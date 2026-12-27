// Collector catalog scaling: test real /f1 entry and a synthetic >1000-item
// browser catalog. Synthetic cars never enter the production registry/physics.
import test from 'node:test';
import assert from 'node:assert/strict';
import {startServer} from '../scripts/serve.mjs';
import {chromium} from 'playwright';
import {makeHundredRegistry} from '../public/f1/src/road100-registry.js?v=7';
import {HUNDRED_CARS,HUNDRED_FILES} from '../public/f1/src/road100-registry.js?v=7';
import {TEAMS} from '../public/f1/src/sim.js?v=10';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=55';
import {ROAD_PAINT,savedPaintChoices} from '../public/f1/src/roadpaint.js?v=53';
test('paint preferences are sparse and legacy selections survive',()=>{
 const old=Object.fromEntries(Object.keys(ROAD_PAINT).map(k=>[k,0]));
 Object.assign(old,{f40:true,quattro:2,'not-a-car':1,'22b':999});
 assert.deepEqual(savedPaintChoices(old),{f40:1,quattro:2});
 assert.deepEqual(savedPaintChoices(null),{});
});

test('100% registry accepts exact stable packs and rejects duplicate or gallery-only entries',()=>{
 const c={id:2000,key:'h100-test',physicalSku:'TEST',physicalEdition:'TEST-black',hundredReleaseYear:1999,series:'100% 限定'},load=()=>Promise.resolve();
 const p={cars:[c],paint:{[c.key]:{id:2000,finishes:[{art:1},{},{}]}},art:{[c.key]:[()=>{}]},load};
 const r=makeHundredRegistry([p]);assert.equal(r.cars[0],c);assert.deepEqual(r.files,[[c.key,load]]);assert.equal(r.paint[c.key].id,2000);
 assert.throws(()=>makeHundredRegistry([p,p]),/Duplicate 100%/);
 assert.throws(()=>makeHundredRegistry([{...p,cars:[{...c,kind:'motorcycle'}]}]),/Invalid 100% road/);
 assert.throws(()=>makeHundredRegistry([{...p,art:{}}]),/Invalid 100% finish/);
});

test('a redrawn 100% casting keeps its identity, takes its new measures and artwork, and its new mesh counts',()=>{
 const c={id:2000,key:'h100-test',physicalSku:'TEST',physicalEdition:'TEST-black',hundredReleaseYear:1999,series:'100% 限定',dims:{length:5}},load=()=>Promise.resolve(),fresh=()=>Promise.resolve(),drawn=[()=>{}];
 const p={cars:[c],paint:{[c.key]:{id:2000,finishes:[{art:1},{},{}]}},art:{[c.key]:[()=>{}]},load};
 const r=makeHundredRegistry([p],[{cars:[{key:c.key,dims:{length:4}}],art:{[c.key]:drawn},load:fresh}]);
 assert.equal(r.cars.length,1);assert.equal(r.cars[0].id,2000);assert.equal(r.cars[0].dims.length,4);assert.equal(c.dims.length,5);
 assert.equal(r.art[c.key],drawn);assert.equal(r.files.at(-1)[1],fresh);assert.equal(r.paint[c.key].id,2000);
 const own=r.paint[c.key].finishes[0],coat=makeHundredRegistry([p],[{cars:[{key:c.key}],coats:{[c.key]:{paint:'#123456'}},load}]).paint[c.key].finishes;
 assert.equal(coat[0].paint,own.art?'#123456':own.paint);assert.ok(coat.filter(f=>!f.art).every(f=>f.paint!=='#123456'));
 assert.throws(()=>makeHundredRegistry([p],[{cars:[{key:'unknown'}],load}]),/Invalid refined/);
 assert.throws(()=>makeHundredRegistry([p],[{cars:[{key:c.key,open:{}}],load}]),/Invalid refined/);
});
test('F1 catalog selection: native filters and paginated rival chips, including 1100 entries', {timeout:240000}, async()=>{
 const server=await startServer(0,'127.0.0.1',{headers:true}),url='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),
   args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
  const ctx=await browser.newContext({viewport:{width:320,height:568},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const p=await ctx.newPage(),errors=[],packs=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>{if(/\/road(?:id|100|elite|designer|vintage|employee)-.*\.js\?/.test(r.url())&&!r.url().includes('-data.js')&&!r.url().includes('registry')&&!r.url().includes('tools'))packs.push(r.url());});
  await p.goto(url+'/f1/?q=low');await p.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:30000});
  const select=p.locator('#team'),find=p.locator('#car-search'),filter=p.locator('#car-series');
  const initial=await select.inputValue();
  assert.equal(await p.locator('#guests button[data-key]').count(),5);
  assert.equal(packs.length,0,'no parked id mesh fetched at startup');
  await find.fill('ＦＸＢ０３');assert.equal(await select.inputValue(),initial,'typing keeps selected F1 car');
  assert.match(await p.locator('#car-search-status').innerText(),/1 台匹配/);
  assert.equal(await select.locator('option').count(),2);
  await select.selectOption('1200');assert.equal(await select.inputValue(),'1200');
  await filter.selectOption('rlc');assert.equal(await select.inputValue(),'1200','changing category pins current car');
  assert.equal(await select.locator('option').count(),1,'mismatched current car still available');
  await find.fill('');assert.equal(await select.inputValue(),'1200');
  await filter.selectOption('all');assert.equal(await select.inputValue(),'1200');
  const expected=[...TEAMS,...ROAD_TEAMS].map(t=>String(t.id)).sort();
  assert.deepEqual((await select.locator('option').evaluateAll(opts=>opts.map(o=>o.value))).sort(),expected,'all registered F1 and road identities available again, with no duplicates');
  // New collector categories are independent, and filtering must preserve
  // the pinned selection even when it is not a member of the category.
  for(const [key,series] of [['elite','Elite 64 限定'],['designer','Designer 联名'],['vintage','Vintage 经典红线'],['employee','员工限定']]){
   const ids=ROAD_TEAMS.filter(t=>t.road.series===series).map(t=>String(t.id));
   if(!ids.length)continue;
   await filter.selectOption(key);
   assert.deepEqual((await select.locator('option').evaluateAll(opts=>opts.map(o=>o.value))).sort(),['1200',...ids].sort(),key+' filter includes all its physical SKUs plus pinned current car');
   assert.equal(await select.inputValue(),'1200');
  }
  await filter.selectOption('all');
  assert.deepEqual((await select.locator('option').evaluateAll(opts=>opts.map(o=>o.value))).sort(),expected);

  await p.locator('#inspect-livery').click({timeout:30000});
  await p.locator('#road-club').click();
  assert.equal(await p.locator('#road-club').getAttribute('aria-pressed'),'true');
  await p.locator('#close-livery').click();
  const prefs=await p.evaluate(()=>JSON.parse(localStorage.getItem('chase-formula26-prefs-v1')));
  assert.deepEqual(prefs.roadPaint,{'id-fxb03':1});
  await p.locator('#guests .guests-more').click();assert.ok(await p.locator('#guests button[data-key]').count()<=24);
  await p.getByLabel('搜索同场名车',{exact:true}).fill('FXB04');
  const rival=p.locator('#guests button[data-key="id-fxb04"]');await rival.click();
  assert.equal(await rival.getAttribute('aria-pressed'),'true');
  await p.locator('#guests .guests-more').click();assert.equal(await rival.getAttribute('aria-pressed'),'true');
  assert.equal(await p.locator('#guests button[data-key]').count(),6);
  await p.reload();await p.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:30000});
  assert.equal(await p.locator('#team').inputValue(),'1200');
  assert.equal(await p.locator('#guests button[data-key="id-fxb04"]').getAttribute('aria-pressed'),'true');
  await p.locator('#inspect-livery').click({timeout:30000});assert.equal(await p.locator('#road-club').getAttribute('aria-pressed'),'true');
  await p.locator('#road-stock').click();assert.equal(await p.locator('#road-stock').getAttribute('aria-pressed'),'true');
  await p.locator('#close-livery').click();
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('chase-formula26-prefs-v1')).roadPaint),{});
  if(HUNDRED_CARS.length){
   await filter.selectOption('hundred');await find.fill('16452');
   const sharedSku=HUNDRED_CARS.filter(c=>c.physicalSku==='16452');
   assert.ok(sharedSku.length>=2,'multiple documented 16452 editions exist');
   assert.deepEqual((await select.locator('option').evaluateAll(opts=>opts.map(o=>o.value))).sort(),['1200',...sharedSku.map(c=>String(c.id))].sort(),'all distinct 16452 physical editions and only the pinned current car');
   assert.equal(new Set(await select.locator('option').evaluateAll(opts=>opts.map(o=>o.textContent))).size,sharedSku.length+1,'each physical edition is visibly distinguishable');
   let arrived,release,finished;
   const requested=new Promise(r=>arrived=r),gate=new Promise(r=>release=r),handled=new Promise(r=>finished=r);
   // (the mesh file that holds the car now: a redrawn casting has moved to a newer one)
   const own=HUNDRED_FILES.findLast(([k])=>k.split(' ').includes(HUNDRED_CARS.find(c=>c.id===2005).key))[1].toString().match(/road100-[\w-]+\.js/)[0],pattern=url=>url.pathname.endsWith('/'+own);
   const delayed=async r=>{arrived();await gate;try{await r.continue();}finally{finished();}};
   await p.route(pattern,delayed);
   try{
    await select.selectOption('2005');await requested;
    assert.equal(await p.locator('#team-meta').getAttribute('aria-busy'),'true');
    // The former ID mesh is ready, so a quick switch must clear the stale loading indicator.
    await select.selectOption('1200');
    assert.notEqual(await p.locator('#team-meta').getAttribute('aria-busy'),'true');
   }finally{release();await handled;await p.unroute(pattern,delayed);}
   await select.selectOption('2005');
   await p.waitForFunction(()=>document.querySelector('#team-meta').getAttribute('aria-busy')!=='true');
   await p.locator('#inspect-livery').click();
   await p.locator('#road-stock').waitFor();
   assert.ok(await p.locator('#road-hood').isVisible());
   await p.locator('#road-hood').click();
   assert.equal(await p.locator('#road-hood').getAttribute('aria-expanded'),'true');
   await p.locator('#close-livery').click();
   assert.ok(packs.some(url=>url.includes('/'+own)),'selected physical collection loaded on demand');
   const sourceLink=await p.locator('#team-meta .road-src').getAttribute('href');
   const src=await ctx.newPage();try{await src.goto(url+sourceLink);assert.equal(await src.locator('[id='+JSON.stringify(sourceLink.split('#')[1])+']').count(),1);}finally{await src.close();}
   await find.fill('');await filter.selectOption('all');
  }
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile page no horizontal overflow');
  for(const [width,height] of [[390,844],[568,320],[740,360],[1280,720],[320,568]]){
   await p.setViewportSize({width,height});
   const sizes=await p.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,car:['#car-search','#car-series','#team','#start'].map(id=>{const r=document.querySelector(id).getBoundingClientRect();return [r.left,r.right,r.top,r.bottom];})}));
   assert.ok(sizes.scroll<=sizes.w&&sizes.car.every(([left,right])=>left>=0&&right<=width+1),'no horizontal overflow at '+width+'x'+height);
   const [, ,top,bottom]=sizes.car.at(-1);assert.ok(top>=0&&bottom<=height+1,'start remains visible at '+width+'x'+height);
  }


  // Test the exact browser DOM of a 1,100-model catalogue, independently
  // from the real selection. The fixture stays detached from the race.
  const stats=await p.evaluate(async()=>{
   const mod=await import(document.querySelector('link[href*="/garage.js?"]').href);
   const many=Array.from({length:1100},(_,i)=>({id:2000+i,name:'Test Car '+i,road:{key:'test-'+i,name:'Test Car '+i,short:'Test '+i,series:'100% 限定',physicalSku:'SKU'+i,hundredReleaseYear:1997+i%12,paint:'#abc'}}));
   for(const [i,colour] of [[0,'金色'],[12,'红色']]){many[i].name=many[i].road.name='同名车型';many[i].road.short='同名';many[i].road.physicalSku='SAME-SKU';many[i].road.physicalEdition='same-'+i;many[i].road.variantLabel=colour;}
   const t=performance.now(),catalog=mod.makeGarageCatalog(many),index=performance.now()-t;
   const wrapper=document.createElement('div');wrapper.id='scale-fixture';
   const s=document.createElement('select');s.id='scale-select';const f=document.createElement('input');f.id='scale-find';const series=document.createElement('select');series.id='scale-series';const status=document.createElement('p');
   const f1=document.createElement('option');f1.value='0';f1.textContent='F1';s.append(f1);
   const g=document.createElement('div');g.id='scale-guests';g.className='guests';wrapper.append(f,series,s,status,g);document.querySelector('#garage').append(wrapper);
   let a=performance.now();const set=new Set();mod.fillGarage(s,{query:f,series,status,catalog});const native=performance.now()-a;
   a=performance.now();const sync=mod.guestPicker(g,()=>({id:0}),{catalog,selection:set});const folded=performance.now()-a;
   const count=g.querySelectorAll('[data-key]').length,dom=g.querySelectorAll('*').length;
   a=performance.now();g.querySelector('.guests-more').click();const expanded=performance.now()-a;
   const openCount=g.querySelectorAll('[data-key]').length,openDom=g.querySelectorAll('*').length;
   a=performance.now();f.value='SKU1099';f.dispatchEvent(new Event('input'));const search=performance.now()-a;
   return {index,native,folded,expanded,search,count,dom,openCount,openDom,nativeMatches:s.options.length,selected:s.value,groupCount:catalog.headings.length};
  });
  assert.equal(stats.count,5);assert.equal(stats.openCount,24);assert.ok(stats.openDom<100);assert.equal(stats.nativeMatches,2);assert.equal(stats.selected,'0');
  assert.equal(stats.groupCount,12);
  await p.locator('#scale-find').fill('SAME-SKU');
  const duplicates=await p.locator('#scale-select option').allTextContents();
  assert.ok(duplicates.some(s=>s.includes('SAME-SKU')&&s.includes('金色'))&&duplicates.some(s=>s.includes('SAME-SKU')&&s.includes('红色')),'same-name same-SKU paint variants remain distinguishable');

  await p.locator('#scale-select').selectOption('2012');
  await p.locator('#scale-find').fill('不存在');
  assert.equal(await p.locator('#scale-select').inputValue(),'2012');
  const duplicateQuery=p.locator('#scale-guests input[aria-label="搜索同场名车"]');
  await duplicateQuery.fill('SAME-SKU');
  const duplicateChip=p.locator('#scale-guests [data-key="test-12"]');
  assert.ok((await duplicateChip.getAttribute('aria-label')).includes('SAME-SKU'));
  assert.ok((await duplicateChip.getAttribute('title')).includes('红色'));
  assert.ok((await duplicateChip.textContent()).includes('红色'));
  await p.locator('#scale-find').fill('SKU1099');
  await p.locator('#scale-select').selectOption('3099');assert.equal(await p.locator('#scale-select').inputValue(),'3099');
  await p.locator('#scale-find').fill('不存在');assert.equal(await p.locator('#scale-select').inputValue(),'3099');
  const resultQuery=p.locator('#scale-guests input[aria-label="搜索同场名车"]');
  await resultQuery.fill('SKU1099');const last=p.locator('#scale-guests button[data-key="test-1099"]');await last.click();
  assert.equal(await last.getAttribute('aria-pressed'),'true');await resultQuery.fill('SKU1');
  assert.equal(await last.getAttribute('aria-pressed'),'true');
  assert.ok(await p.locator('#scale-guests [data-key]').count()<=25);
  console.log('catalog browser timings (ms; software-GL cloud)',JSON.stringify(stats));
  assert.deepEqual(errors,[]);
  // The other public app paths are still served by the same entry router.
  for(const path of ['/chase/','/x/']){const response=await p.request.get(url+path);assert.equal(response.status(),200);assert.ok(!(await response.text()).includes('id="car-search"'));}
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});
