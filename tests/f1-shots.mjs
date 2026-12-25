// Shared by the FORMULA 26 browser tests that look at the picture: screenshots (saved, and with
// PRINT_SHOTS=1 also printed to the log as base64 JPEG for reviewers who can only read CI logs),
// WebGL counters, and the start of a race.
import {mkdirSync} from 'node:fs';
import {chromium} from 'playwright';

export const open=()=>chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),
 args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const SHOTS='test-results/screens';
mkdirSync(SHOTS,{recursive:true});
const PRINT=process.env.PRINT_SHOTS==='1';
export async function shot(page,name){
 await page.screenshot({path:`${SHOTS}/${name}.png`,timeout:120000});
 if(!PRINT)return;
 const b64=(await page.screenshot({type:'jpeg',quality:62,scale:'css',timeout:120000})).toString('base64');
 for(let i=0,k=0;i<b64.length;i+=3000,k++)console.log(`SHOT ${name} ${k} ${b64.slice(i,i+3000)}`);
}

export function probe(){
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
export async function sample(page,ms,{minFrames=1,warmupFrames=0,timeout=120000}={}){
 await page.evaluate(()=>{window.__f1perf.frames=[];window.__f1perf.on=true;});
 if(warmupFrames){
  await page.waitForFunction(n=>window.__f1perf.frames.length>=n,warmupFrames,{timeout});
  await page.evaluate(()=>{window.__f1perf.frames=[];});
 }
 await page.waitForTimeout(ms);
 // Software rendering can deliver only two frames in four seconds. Require a
 // bounded, meaningful steady-state sample instead of treating those as a median.
 await page.waitForFunction(n=>window.__f1perf.frames.length>=n,minFrames,{timeout});
 return page.evaluate(()=>{const s=window.__f1perf;s.on=false;const f=s.frames,g=f.slice(1).map((x,i)=>x.at-f[i].at).sort((a,b)=>a-b),j=f.map(x=>x.js).sort((a,b)=>a-b);
  const c=f.map(x=>x.calls).sort((a,b)=>a-b);
  return {frames:f.length,js:+(j[j.length>>1]||0).toFixed(2),interval:+(g[g.length>>1]||0).toFixed(1),calls:c[c.length>>1],maxCalls:c.at(-1),quality:document.documentElement.dataset.quality,renderer:document.documentElement.dataset.renderer};});
}
// Race start: wait for the lights to go out, then launch (a key press or a tap on the picture).
export async function launch(page,touch){
 await page.waitForFunction(()=>document.querySelector('#lights').classList.contains('out'),null,{timeout:400000});
 if(touch)await page.touchscreen.tap(195,360);else await page.keyboard.press('ArrowUp');
}
export const median=a=>{const b=[...a].sort((x,y)=>x-y);return b.length?b[Math.floor(b.length/2)]:NaN;};
export const pct=(a,p)=>{const b=[...a].sort((x,y)=>x-y);return b.length?b[Math.min(b.length-1,Math.floor(b.length*p))]:NaN;};
