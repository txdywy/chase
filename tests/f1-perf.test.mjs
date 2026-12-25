// FORMULA 26 on an iPhone-sized screen: frame cost, draw calls and screenshots.
// SwiftShader draws on the CI CPU, so wall-clock frame time says little about a phone.
// We measure what the page controls: JS time inside each animation frame (simulation,
// scene update and WebGL command submission), draw calls and triangles per frame.
// The counters wrap the WebGL API from an init script, so they work for any renderer.
import test from 'node:test';
import assert from 'node:assert/strict';
import {startServer} from '../scripts/serve.mjs';
import {open,shot,probe,sample,launch,median,pct} from './f1-shots.mjs';

// The budgets hold for the middle one of several frames: a slow machine draws one a second, and with two of
// them a single hiccup is the result. Look for longer until there are enough.
const steady=async(page,ms,frames=9)=>{let s=await sample(page,ms);for(let k=2;s.frames<frames&&k<=8;k*=2)s=await sample(page,ms*k);return s;};
test('F1 phone frame cost, draw calls and screenshots', {timeout:1500000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 let browser;
 try{
  browser=await open();
  const errors=[],logs=[];
  // Desktop: garage showcase, chase camera at speed, onboard camera.
  const dctx=await browser.newContext({viewport:{width:1280,height:720}});
  await dctx.addInitScript(probe);
  const d=await dctx.newPage();
  d.on('pageerror',e=>errors.push(String(e)));d.on('console',m=>{if(m.type()==='error'||m.type()==='warning')logs.push(m.text());});
  await d.goto(url+'?q=high');
  await d.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:15000});
  await d.waitForTimeout(600);
  console.log('F1 desktop garage (q=high):',JSON.stringify(await sample(d,4000)));
  await shot(d,'f1-desktop-garage');
  await d.locator('#team').selectOption('3');await d.waitForTimeout(400);
  await shot(d,'f1-desktop-garage-team3');
  // Studio close-ups of the paint: a gloss red car from the side, a metallic silver car head-on.
  await d.getByRole('button',{name:'看涂装'}).click();
  await d.getByRole('dialog').getByRole('button',{name:'侧面',exact:true}).click();await d.waitForTimeout(300);
  assert.ok(await d.locator('#road-finish').isHidden());
  await shot(d,'f1-desktop-livery-side');
  await d.getByRole('dialog').getByRole('button',{name:'返回车库'}).click();
  await d.locator('#team').selectOption('1');await d.waitForTimeout(300);
  await d.getByRole('button',{name:'看涂装'}).click();await d.waitForTimeout(300);
  await shot(d,'f1-desktop-livery-front');
  await d.getByRole('dialog').getByRole('button',{name:'尾翼',exact:true}).click();await d.waitForTimeout(300);
  await shot(d,'f1-desktop-livery-rear');
  await d.getByRole('dialog').getByRole('button',{name:'返回车库'}).click();
  await d.locator('#mode').selectOption('race');
  await d.getByRole('button',{name:'发车',exact:true}).click();
  await d.waitForTimeout(500);
  await shot(d,'f1-desktop-grid');
  await launch(d,false);
  await d.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>25,null,{timeout:400000});
  console.log('F1 desktop race (q=high):',JSON.stringify(await sample(d,4000)));
  await shot(d,'f1-desktop-chase');
  await d.keyboard.press('KeyC');await d.waitForTimeout(500);
  await shot(d,'f1-desktop-onboard');
  await dctx.close();
  // An AMG race with three road rivals on the grid, on the middle tier at a smaller size
  // (SwiftShader takes ~2 s a frame at q=high): the same budget as the F1 field.
  const rctx=await browser.newContext({viewport:{width:960,height:540}});
  await rctx.addInitScript(probe);
  const r0=await rctx.newPage();
  r0.on('pageerror',e=>errors.push(String(e)));r0.on('console',x=>{if(x.type()==='error'||x.type()==='warning')logs.push(x.text());});
  await r0.goto(url+'?q=mid');
  await r0.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:15000});
  await r0.locator('#team').selectOption('103');await r0.locator('#mode').selectOption('race');
  for(const key of ['f40','quattro','22b']){const b=r0.locator('#guests button[data-key="'+key+'"]');if(await b.getAttribute('aria-pressed')!=='true')await b.click();}
  await r0.getByRole('button',{name:'发车',exact:true}).click();
  await r0.waitForTimeout(500);
  await shot(r0,'f1-road-grid');
  await launch(r0,false);
  await r0.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>25,null,{timeout:400000});
  const road=await steady(r0,4000);
  console.log('F1 road-car race (q=mid, 960x540):',JSON.stringify(road));
  await shot(r0,'f1-road-chase');
  await r0.keyboard.press('KeyC');await r0.waitForTimeout(500);
  await shot(r0,'f1-road-bonnet');
  await rctx.close();

  // Phone: 390x844 at 3x, the size used for the main game's numbers.
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true});
  await ctx.addInitScript(probe);
  const m=await ctx.newPage();
  m.on('pageerror',e=>errors.push(String(e)));m.on('console',x=>{if(x.type()==='error'||x.type()==='warning')logs.push(x.text());});
  await m.goto(url);
  await m.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:15000});
  await m.waitForTimeout(400);
  await shot(m,'f1-phone-garage');
  await m.getByRole('button',{name:'发车',exact:true}).tap();
  await launch(m,true);
  await m.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>40,null,{timeout:200000});
  await m.evaluate(()=>{window.__f1perf.frames=[];window.__f1perf.timers=[];window.__f1perf.on=true;});
  await m.waitForFunction(()=>window.__f1perf.frames.length>=60,null,{timeout:200000});
  const r=await m.evaluate(()=>{const s=window.__f1perf;s.on=false;return {frames:s.frames,timers:s.timers,dpr:devicePixelRatio,w:document.querySelector('#world').width,h:document.querySelector('#world').height,renderer:document.documentElement.dataset.renderer||'old',quality:document.documentElement.dataset.quality||'-'};});
  const js=r.frames.map(f=>f.js),calls=r.frames.map(f=>f.calls),tris=r.frames.map(f=>f.tris);
  const gaps=r.frames.slice(1).map((f,i)=>f.at-r.frames[i].at);
  console.log(`F1 perf (390x844 @3x, SwiftShader, ${r.frames.length} frames): JS median ${median(js).toFixed(2)} ms, p95 ${pct(js,.95).toFixed(2)} ms; `+
   `frame median ${median(gaps).toFixed(1)} ms; draw calls median ${median(calls)} (max ${Math.max(...calls)}), triangles median ${Math.round(median(tris))}; canvas ${r.w}x${r.h}; renderer ${r.renderer}, quality ${r.quality}`);
  console.log(`F1 music scheduler (phone race): ${r.timers.length} ticks, median ${median(r.timers).toFixed(3)} ms, p95 ${pct(r.timers,.95).toFixed(3)} ms`);
  await shot(m,'f1-phone-race');
  await m.locator('#camera').tap();await m.waitForTimeout(400);
  await shot(m,'f1-phone-onboard');
  // Same phone at the tier a real phone starts on (the CI machine has no GPU, so auto picks low).
  // (The low-tier race is closed first: it would keep racing beside this page and share the CPU.)
  await m.close();
  const mm=await ctx.newPage();mm.on('pageerror',e=>errors.push(String(e)));
  await mm.goto(url+'?q=mid');await mm.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:15000});
  await mm.getByRole('button',{name:'发车',exact:true}).tap();
  await launch(mm,true);await mm.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>40,null,{timeout:200000});
  const mid=await steady(mm,8000);
  console.log('F1 phone race (q=mid):',JSON.stringify(mid));
  await shot(mm,'f1-phone-mid');
  if(logs.length)console.log('console:',logs.join('\n'));
  assert.ok(r.frames.length>=60);
  assert.ok(median(calls)<=120,'draw calls '+median(calls));
  assert.ok(median(js)<8,'JS per frame '+median(js));
  if(r.timers.length)assert.ok(median(r.timers)<2,'music scheduler per tick '+median(r.timers));
  assert.deepEqual(errors,[]);
  assert.equal(r.renderer,'full','the full renderer started (console: '+logs.join(' | ')+')');
  // The same budget at mid, the tier real phones start on (more programs, tree-card passes).
  assert.deepEqual([mid.renderer,mid.quality],['full','mid'],'mid quality ran the full renderer');
  assert.ok(mid.frames>=6,'mid frames '+mid.frames);
  assert.ok(mid.calls<=120,'mid draw calls '+mid.calls);
  assert.ok(mid.js<8,'mid JS per frame '+mid.js);
  assert.ok(road.calls<=120,'road-car race draw calls '+road.calls);
  assert.ok(road.js<8,'road-car race JS per frame '+road.js);
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});
