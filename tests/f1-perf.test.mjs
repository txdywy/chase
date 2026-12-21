// FORMULA 26 on an iPhone-sized screen: frame cost, draw calls and screenshots.
// SwiftShader draws on the CI CPU, so wall-clock frame time says little about a phone.
// We measure what the page controls: JS time inside each animation frame (simulation,
// scene update and WebGL command submission), draw calls and triangles per frame.
// The counters wrap the WebGL API from an init script, so they work for any renderer.
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
import {startServer} from '../scripts/serve.mjs';

const SHOTS='test-results/screens';
mkdirSync(SHOTS,{recursive:true});
const PRINT=process.env.PRINT_SHOTS==='1';
async function shot(page,name){
 await page.screenshot({path:`${SHOTS}/${name}.png`,timeout:120000});
 if(!PRINT)return;
 const b64=(await page.screenshot({type:'jpeg',quality:62,scale:'css',timeout:120000})).toString('base64');
 for(let i=0,k=0;i<b64.length;i+=3000,k++)console.log(`SHOT ${name} ${k} ${b64.slice(i,i+3000)}`);
}

function probe(){
 const stat={frames:[],calls:0,tris:0,glErrors:0,on:false,timers:[]};
 window.__f1perf=stat;
 // The music schedules notes from a timer, outside the animation frame: time those callbacks too.
 const every=window.setInterval.bind(window);
 window.setInterval=(cb,ms,...a)=>every(()=>{const s=performance.now();cb(...a);if(stat.on)stat.timers.push(performance.now()-s);},ms);
 const count=(proto)=>{
  if(!proto)return;
  const wrap=(name,prims)=>{const f=proto[name];if(!f)return;proto[name]=function(...a){if(stat.on){stat.calls++;stat.tris+=prims(a);}return f.apply(this,a);};};
  const tri=(mode,n)=>mode===4?n/3:mode===5||mode===6?Math.max(0,n-2):0;
  wrap('drawArrays',a=>tri(a[0],a[2]));
  wrap('drawElements',a=>tri(a[0],a[1]));
  wrap('drawArraysInstanced',a=>tri(a[0],a[2])*a[3]);
  wrap('drawElementsInstanced',a=>tri(a[0],a[1])*a[4]);
 };
 count(window.WebGLRenderingContext?.prototype);count(window.WebGL2RenderingContext?.prototype);
 const raf=window.requestAnimationFrame.bind(window);
 window.requestAnimationFrame=cb=>raf(t=>{
  const c0=stat.calls,t0=stat.tris,s=performance.now();
  cb(t);
  if(stat.on&&stat.calls>c0)stat.frames.push({js:performance.now()-s,calls:stat.calls-c0,tris:stat.tris-t0,at:s});
 });
}
// JS time and interval of animation frames over a few seconds, in whatever state the page is.
async function sample(page,ms){
 await page.evaluate(()=>{window.__f1perf.frames=[];window.__f1perf.on=true;});
 await page.waitForTimeout(ms);
 return page.evaluate(()=>{const s=window.__f1perf;s.on=false;const f=s.frames,g=f.slice(1).map((x,i)=>x.at-f[i].at).sort((a,b)=>a-b),j=f.map(x=>x.js).sort((a,b)=>a-b);
  const c=f.map(x=>x.calls).sort((a,b)=>a-b);
  return {frames:f.length,js:+(j[j.length>>1]||0).toFixed(2),interval:+(g[g.length>>1]||0).toFixed(1),calls:c[c.length>>1],maxCalls:c.at(-1),quality:document.documentElement.dataset.quality,renderer:document.documentElement.dataset.renderer};});
}
// Race start: wait for the lights to go out, then launch (a key press or a tap on the picture).
async function launch(page,touch){
 await page.waitForFunction(()=>document.querySelector('#lights').classList.contains('out'),null,{timeout:400000});
 if(touch)await page.touchscreen.tap(195,360);else await page.keyboard.press('ArrowUp');
}
const median=a=>{const b=[...a].sort((x,y)=>x-y);return b.length?b[Math.floor(b.length/2)]:NaN;};
const pct=(a,p)=>{const b=[...a].sort((x,y)=>x-y);return b.length?b[Math.min(b.length-1,Math.floor(b.length*p))]:NaN;};

test('F1 phone frame cost, draw calls and screenshots', {timeout:1500000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
 let browser;
 try{
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args});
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
  // 名车车库: each road car in the garage and from the side in the studio.
  await d.keyboard.press('Escape');
  // The studio stills need the final pose. SwiftShader can queue the entire
  // hood animation while it is still drawing the first close-up. Only this
  // gallery uses reduced motion. The timed driving samples use other contexts.
  await d.emulateMedia({reducedMotion:'reduce'});
  await d.getByRole('button',{name:'返回车库'}).click();
  for(const id of ['100','101','102','103','104']){
   await d.locator('#team').selectOption(id);await d.waitForTimeout(300);
   await shot(d,'f1-road-'+id+'-garage');
   await d.getByRole('button',{name:'看涂装'}).click();
   await d.getByRole('dialog').getByRole('button',{name:'侧面',exact:true}).click();await d.waitForTimeout(250);
   await shot(d,'f1-road-'+id+'-side');
   assert.equal(await d.locator('#road-stock').getAttribute('aria-pressed'),'true');
   await d.locator('#road-club').click();
   assert.equal(await d.locator('#road-club').getAttribute('aria-pressed'),'true');
   await shot(d,'f1-road-'+id+'-club');
   assert.equal(await d.locator('#road-hood').isVisible(),id==='104');
   if(id==='104'){
    assert.equal(await d.locator('#road-stock').innerText(),'电镀靛蓝');
    assert.equal(await d.locator('#road-club').innerText(),'钛灰红线');
    await d.locator('#road-hood').click();
    assert.equal(await d.locator('#road-hood').getAttribute('aria-expanded'),'true');
    assert.equal(await d.locator('#front-livery').getAttribute('aria-pressed'),'true');
    // Let Chrome present the open engine bay before capturing the canvas.
    await d.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    await shot(d,'f1-road-104-open');
    await d.locator('#road-hood').click();
    assert.equal(await d.locator('#road-hood').getAttribute('aria-expanded'),'false');
   }
   if(id==='100'){
    const dialog=d.getByRole('dialog');
    await d.mouse.move(480,300);await d.mouse.down();
    assert.ok(await dialog.evaluate(el=>el.classList.contains('dragging')));
    await d.mouse.move(735,300,{steps:3});await d.mouse.up();
    await shot(d,'f1-road-orbit');
    assert.ok(await dialog.evaluate(el=>!el.classList.contains('dragging')));
   }
   await d.getByRole('dialog').getByRole('button',{name:'返回车库'}).click();
  }
  await d.reload();
  await d.locator('#team').selectOption('100');
  await d.locator('#inspect-livery').click();
  assert.equal(await d.locator('#road-club').getAttribute('aria-pressed'),'true');
  await d.locator('#road-stock').click();
  assert.equal(await d.locator('#road-club').getAttribute('aria-pressed'),'false');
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
  const road=await sample(r0,4000);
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
  const mid=await sample(mm,8000);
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
