// The race weekend (真实正赛) in the real page on a small phone: garage options, qualifying, its grid
// screen, the race from that grid with intervals, strategy line, pit button and race-control flags.
import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {startServer} from '../scripts/serve.mjs';

const startButton=p=>p.getByRole('button',{name:'发车',exact:true});
test('F1 race weekend: garage options, qualifying, grid screen, race HUD with gaps, strategy and flags', {timeout:240000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
 let browser;
 try{
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args});
  const m=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,deviceScaleFactor:2,reducedMotion:'reduce'});
  const errors=[];m.on('pageerror',e=>errors.push(String(e)));
  await m.addInitScript(()=>{if(!localStorage.getItem('chase-formula26-prefs-v1'))localStorage.setItem('chase-formula26-prefs-v1',JSON.stringify({music:'off'}));});
  // Test hook: the race state (to jump ahead in a session).
  await m.route('**/f1/src/main.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+'\n;window.__race=()=>current;'});});
  await m.goto(url);await startButton(m).waitFor({timeout:20000});
  assert.equal(await m.locator('#gp-laps').isHidden(),true,'only for the race weekend');
  await m.locator('#mode').selectOption('real');
  await m.locator('#gp-laps').waitFor({state:'visible'});
  assert.equal(await m.locator('#laps').isHidden(),true,'the short race lengths make way');
  assert.equal(await m.locator('#grid').isHidden(),true);
  assert.deepEqual(await m.locator('#gp-laps button').evaluateAll(o=>o.map(x=>x.dataset.v)),['5','8','12']);
  assert.equal(await m.locator('#gp-laps button[aria-pressed=true]').innerText(),'8','8 laps by default');
  assert.equal(await m.locator('#gp-grid').inputValue(),'quali');
  assert.equal(await m.locator('#gp-incidents').isChecked(),true);
  assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await m.locator('#gp-laps button[data-v="5"]').tap();
  // Qualifying: one flying lap on new softs, no pit stops.
  await startButton(m).tap();
  await m.waitForFunction(()=>document.querySelector('#place').textContent==='排位赛',null,{timeout:20000});
  assert.match(await m.locator('#lap').innerText(),/出场圈|飞驰圈/);
  assert.equal(await m.locator('#pit').isHidden(),true,'no pit stops in qualifying');
  assert.equal(await m.evaluate(()=>window.__race().compound),'S');
  // (jump to the last few metres of the lap)
  await m.waitForFunction(()=>window.__race().started,null,{timeout:30000});
  await m.evaluate(()=>{const g=window.__race();g.s=g.track.length-120;});
  await m.locator('#result').waitFor({state:'visible',timeout:60000});
  assert.match(await m.locator('#result-label').innerText(),/QUALIFYING/);
  assert.match(await m.locator('#result-title').innerText(),/排位第 \d · 发车位 P\d/);
  assert.equal(await m.locator('#classification li').count(),8);
  assert.match(await m.locator('#again').innerText(),/开始正赛/);
  const slot=Number((await m.locator('#result-title').innerText()).match(/P(\d)/)[1]);
  await m.waitForTimeout(900);
  await m.locator('#again').tap();
  // The race from that grid.
  await m.waitForFunction(()=>window.__race()?.rc,null,{timeout:20000});
  assert.equal(await m.evaluate(()=>window.__race().grid),slot);
  assert.equal(await m.locator('#place').innerText(),'P'+slot);
  assert.match(await m.locator('#lap').innerText(),/LAP 1\/5/);
  await m.waitForFunction(()=>window.__race().count<=0,null,{timeout:30000});
  await m.locator('#world').tap({position:{x:160,y:300}});   // (the launch)
  await m.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>60,null,{timeout:30000});
  await m.locator('#gp-plan').waitFor({state:'visible',timeout:8000});
  assert.match(await m.locator('#gp-plan').innerText(),/进站窗口|本圈进站|撑到终点/);
  assert.match(await m.locator('#gaps').innerText(),/[▲▼] [A-Z]{3} [+−]\d|领跑/);
  assert.equal(await m.locator('#pit').isVisible(),true);
  // A car stops: yellow, then the VSC on the HUD.
  await m.evaluate(()=>{const g=window.__race();g.rc.sched=[];g.rc.pend={kind:'vsc',at:0};});
  await m.waitForFunction(()=>document.querySelector('#flag').dataset.kind==='vsc'&&!document.querySelector('#flag').hidden,null,{timeout:10000});
  assert.match(await m.locator('#flag').innerText(),/VSC/);
  assert.match(await m.locator('#gp-plan').innerText(),/VSC · 现在进站只亏约 \d+ 秒/);
  // Everything fits on the small phone: the tower clear of the map, no sideways scroll.
  const a=await m.locator('.tower').boundingBox(),b=await m.locator('.mini').boundingBox(),f=await m.locator('#flag').boundingBox();
  assert.ok(a.y+a.height<=568&&a.x+a.width<=b.x+1,'timing tower beside the map');
  assert.ok(f.x>=0&&f.x+f.width<=320,'the flag fits');
  assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await m.screenshot({path:'test-results/screens/f1-race-weekend-phone.png'}).catch(()=>{});
  assert.deepEqual(errors,[]);
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});
