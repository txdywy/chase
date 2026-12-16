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
 await page.screenshot({path:`${SHOTS}/${name}.png`});
 if(!PRINT)return;
 const b64=(await page.screenshot({type:'jpeg',quality:62,scale:'css'})).toString('base64');
 for(let i=0,k=0;i<b64.length;i+=3000,k++)console.log(`SHOT ${name} ${k} ${b64.slice(i,i+3000)}`);
}

function probe(){
 const stat={frames:[],calls:0,tris:0,glErrors:0,on:false};
 window.__f1perf=stat;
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
const median=a=>{const b=[...a].sort((x,y)=>x-y);return b.length?b[Math.floor(b.length/2)]:NaN;};
const pct=(a,p)=>{const b=[...a].sort((x,y)=>x-y);return b.length?b[Math.min(b.length-1,Math.floor(b.length*p))]:NaN;};

test('F1 phone frame cost, draw calls and screenshots', {timeout:150000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
 let browser;
 try{
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args});
  const errors=[],logs=[];
  // Desktop: garage showcase, chase camera at speed, onboard camera.
  const d=await browser.newPage({viewport:{width:1280,height:720}});
  d.on('pageerror',e=>errors.push(String(e)));d.on('console',m=>{if(m.type()==='error'||m.type()==='warning')logs.push(m.text());});
  await d.goto(url+'?q=high');
  await d.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:15000});
  await d.waitForTimeout(600);
  await shot(d,'f1-desktop-garage');
  await d.locator('#team').selectOption('3');await d.waitForTimeout(400);
  await shot(d,'f1-desktop-garage-team3');
  await d.locator('#mode').selectOption('race');
  await d.getByRole('button',{name:'发车',exact:true}).click();
  await d.waitForTimeout(500);
  await shot(d,'f1-desktop-grid');
  await d.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>150,null,{timeout:60000});
  await shot(d,'f1-desktop-chase');
  await d.keyboard.press('KeyC');await d.waitForTimeout(500);
  await shot(d,'f1-desktop-onboard');
  await d.close();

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
  await m.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>40,null,{timeout:60000});
  await m.evaluate(()=>{window.__f1perf.frames=[];window.__f1perf.on=true;});
  await m.waitForFunction(()=>window.__f1perf.frames.length>=60,null,{timeout:90000});
  const r=await m.evaluate(()=>{const s=window.__f1perf;s.on=false;return {frames:s.frames,dpr:devicePixelRatio,w:document.querySelector('#world').width,h:document.querySelector('#world').height,renderer:document.documentElement.dataset.renderer||'old',quality:document.documentElement.dataset.quality||'-'};});
  const js=r.frames.map(f=>f.js),calls=r.frames.map(f=>f.calls),tris=r.frames.map(f=>f.tris);
  const gaps=r.frames.slice(1).map((f,i)=>f.at-r.frames[i].at);
  console.log(`F1 perf (390x844 @3x, SwiftShader, ${r.frames.length} frames): JS median ${median(js).toFixed(2)} ms, p95 ${pct(js,.95).toFixed(2)} ms; `+
   `frame median ${median(gaps).toFixed(1)} ms; draw calls median ${median(calls)} (max ${Math.max(...calls)}), triangles median ${Math.round(median(tris))}; canvas ${r.w}x${r.h}; renderer ${r.renderer}, quality ${r.quality}`);
  await shot(m,'f1-phone-race');
  await m.locator('#camera').tap();await m.waitForTimeout(400);
  await shot(m,'f1-phone-onboard');
  if(logs.length)console.log('console:',logs.join('\n'));
  assert.ok(r.frames.length>=60);
  assert.ok(median(calls)<=120,'draw calls '+median(calls));
  assert.ok(median(js)<8,'JS per frame '+median(js));
  assert.deepEqual(errors,[]);
  assert.equal(r.renderer,'full','the full renderer started (console: '+logs.join(' | ')+')');
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});
