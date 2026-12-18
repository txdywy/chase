// FORMULA 26 music in a real browser: the synthesis renders cleanly and sits under the engine
// (both rendered offline with the game's own code), and the music switch works and is remembered.
import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {startServer} from '../scripts/serve.mjs';

const launch=()=>chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),
 args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});

test('F1 music renders cleanly and sits under the engine', {timeout:180000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/sources.html';
 let browser;
 try{
  browser=await launch();
  const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(url);
  const r=await p.evaluate(async()=>{
   const {makeMusic}=await import('/f1/src/music.js?v=1'),{makeAudio}=await import('/f1/src/audio.js?v=2');
   const SR=22050,secs=8;
   const stats=b=>{let peak=0,sum=0,bad=0,n=0;
    for(let ch=0;ch<b.numberOfChannels;ch++){const d=b.getChannelData(ch);for(let i=SR;i<d.length;i++){const x=d[i];if(!Number.isFinite(x)){bad++;continue;}const a=Math.abs(x);if(a>peak)peak=a;sum+=x*x;n++;}}
    return {peak:+peak.toFixed(3),rms:+Math.sqrt(sum/n).toFixed(4),bad};};
   async function music(scene,mix){
    const c=new OfflineAudioContext(2,SR*secs,SR),m=makeMusic(),notes=m._render(c,scene,secs-.4,mix);
    return {...stats(await c.startRendering()),notes};
   }
   // The engine as the game plays it at a steady speed: makeAudio on an offline context.
   async function engine(v){
    const c=new OfflineAudioContext(2,SR*secs,SR);Object.defineProperty(c,'state',{get:()=>'running'});
    const AC=window.AudioContext;window.AudioContext=function(){return c;};
    try{
     const s=makeAudio();s.setOn(true,false);s.unlock();
     const o={v,playing:true,brake:false,deploy:false,harvest:false,slip:0,off:false,wall:false,pit:false,near:null};
     for(let t=.05;t<secs-.1;t+=.05)c.suspend(t).then(()=>{s.update(o);c.resume();});
    }finally{window.AudioContext=AC;}
    return stats(await c.startRendering());
   }
   const race={count:0,lap:1,laps:2,progress:.2,v:75,near:99,deploy:false};
   return {
    engine:await engine(70),
    garage:await music('garage'),
    raceCruise:await music('race',race),
    raceBattle:await music('race',{...race,near:8,deploy:true}),
    finalLap:await music('race',{...race,lap:2,near:8}),
    grid:await music('race',{...race,count:3}),
    paused:await music('paused',race),
   };
  });
  console.log('F1 music levels (peak / RMS):',JSON.stringify(r));
  for(const [k,s] of Object.entries(r)){
   assert.equal(s.bad,0,k+' has no NaN samples');
   assert.ok(s.peak<.98,k+' does not clip: '+s.peak);
   assert.ok(s.rms>(k==='grid'?.008:.03),k+' is audible: '+s.rms);
  }
  for(const k of ['raceCruise','raceBattle','finalLap']){
   assert.ok(r[k].rms<r.engine.rms*.8,k+' sits under the engine: '+r[k].rms+' vs '+r.engine.rms);
   assert.ok(r[k].rms>r.engine.rms*.2,k+' is still heard over the engine: '+r[k].rms+' vs '+r.engine.rms);
  }
  assert.ok(r.raceBattle.notes>r.raceCruise.notes,'a battle adds layers');
  assert.ok(r.finalLap.notes>r.raceCruise.notes,'the final lap adds the lead');
  assert.ok(r.grid.notes<r.raceCruise.notes/3,'the grid is calm');
  assert.ok(r.paused.rms<r.raceCruise.rms,'paused music is quieter');
  assert.deepEqual(errors,[]);
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});

test('F1 music switch: plays after the first tap, stops, is remembered, fits a small phone', {timeout:180000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 let browser;
 try{
  browser=await launch();
  const ctx=await browser.newContext({viewport:{width:320,height:568},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  // Count notes (oscillators and noise hits). Sound effects are off, so every new note is music.
  await ctx.addInitScript(()=>{
   window.__notes=0;window.__ctx=[];
   for(const k of ['createOscillator','createBufferSource']){const f=BaseAudioContext.prototype[k];BaseAudioContext.prototype[k]=function(...a){window.__notes++;return f.apply(this,a);};}
   const AC=window.AudioContext;window.AudioContext=class extends AC{constructor(...a){super(...a);window.__ctx.push(this);}};
   if(!localStorage.getItem('chase-formula26-prefs-v1'))localStorage.setItem('chase-formula26-prefs-v1',JSON.stringify({audio:'off'}));
  });
  const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(url);
  await p.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:15000});
  const button=p.locator('#music');
  assert.equal(await button.getAttribute('aria-pressed'),'true');
  assert.equal(await p.evaluate(()=>window.__ctx.length),0,'no audio before a tap');
  // Small phone: the music switch sits beside the sound switch without touching the wordmark.
  const w=await p.locator('.wordmark').boundingBox(),c=await p.locator('.cluster').boundingBox(),m=await button.boundingBox();
  assert.ok(m&&m.width>=44&&m.height>=44,'tap target');
  assert.ok(w.x+w.width<=c.x+1);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.locator('#title').tap();
  await p.waitForFunction(()=>window.__ctx[0]?.state==='running',null,{timeout:8000});
  await p.waitForFunction(()=>window.__notes>12,null,{timeout:8000});
  await button.tap();
  assert.equal(await button.getAttribute('aria-pressed'),'false');
  assert.match(await button.getAttribute('aria-label'),/音乐关/);
  await p.waitForTimeout(500);const quiet=await p.evaluate(()=>window.__notes);
  await p.waitForTimeout(1200);
  assert.equal(await p.evaluate(()=>window.__notes),quiet,'no new notes once the music is off');
  assert.equal(JSON.parse(await p.evaluate(()=>localStorage.getItem('chase-formula26-prefs-v1'))).music,'off');
  await p.reload();await p.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:15000});
  assert.equal(await button.getAttribute('aria-pressed'),'false','the choice is remembered');
  await p.locator('#title').tap();await p.waitForTimeout(800);
  assert.equal(await p.evaluate(()=>window.__notes),0,'stays silent after a reload');
  await button.tap();
  assert.equal(await button.getAttribute('aria-pressed'),'true');
  await p.waitForFunction(()=>window.__notes>12,null,{timeout:8000});
  // Into a race: the race track plays (more notes per second than the garage) and the switch
  // steps aside on a small phone, where the top bar is full; it is back in the pause screen.
  await p.locator('#mode').selectOption('trial');
  await p.getByRole('button',{name:'发车',exact:true}).tap();
  await p.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>15,null,{timeout:60000});
  const a=await p.evaluate(()=>window.__notes);await p.waitForTimeout(2000);
  assert.ok(await p.evaluate(()=>window.__notes)-a>20,'race music is playing');
  assert.equal(await button.isVisible(),false);
  await p.keyboard.press('Escape');await p.getByRole('heading',{name:'暂停进站'}).waitFor();
  assert.equal(await button.isVisible(),true);
  assert.deepEqual(errors,[]);
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});
