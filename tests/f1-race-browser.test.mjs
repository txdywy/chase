import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {startServer} from '../scripts/serve.mjs';

const startButton=p=>p.getByRole('button',{name:'发车',exact:true});
test('F1 full race mode: garage options, qualifying start, race HUD with gaps and strategy', {timeout:150000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
 let browser;
 try{
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args});
  const m=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,deviceScaleFactor:2,reducedMotion:'reduce'});
  const errors=[];m.on('pageerror',e=>errors.push(String(e)));
  await m.goto(url);await startButton(m).waitFor({timeout:15000});
  assert.equal(await m.locator('#gp-opts').isHidden(),true,'only for the full race');
  await m.locator('#mode').selectOption('real');
  await m.locator('#gp-opts').waitFor({state:'visible'});
  assert.deepEqual(await m.locator('#gp-laps option').evaluateAll(o=>o.map(x=>x.value)),['5','8','12']);
  assert.equal(await m.locator('#gp-grid').inputValue(),'quali');
  assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  // Qualifying: one flying lap on softs before the race.
  await startButton(m).tap();
  await m.waitForFunction(()=>document.querySelector('#place').textContent==='排位赛',null,{timeout:20000});
  assert.match(await m.locator('#lap').innerText(),/暖胎|飞驰圈/);
  assert.equal(await m.locator('#pit').isHidden(),true,'no pit stops in qualifying');
  await m.getByRole('button',{name:'暂停',exact:true}).tap();
  await m.getByRole('button',{name:'返回车库'}).tap();
  // Race from a grid by team pace: positions, gaps, strategy line, pit button.
  await m.locator('#gp-grid').selectOption('pace');await m.locator('#gp-laps').selectOption('5');
  await m.locator('#tyre').selectOption('S');
  await startButton(m).tap();
  await m.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>9,null,{timeout:30000});
  assert.match(await m.locator('#place').innerText(),/^P\d \/ 8$/);
  assert.match(await m.locator('#lap').innerText(),/第 1 \/ 5 圈/);
  await m.locator('#gp-line').waitFor({state:'visible',timeout:5000});
  assert.match(await m.locator('#gp-line').innerText(),/前 [A-Z]{3} \+\d|后 [A-Z]{3} −\d|领跑/);
  assert.match(await m.locator('#gp-plan').innerText(),/进站窗口|本圈进站|撑到终点/);
  assert.match(await m.locator('#tyre-wear').innerText(),/软胎/);
  assert.equal(await m.locator('#pit').isVisible(),true);
  // The timing box stays on screen and clear of the mini map on a small phone.
  const a=await m.locator('.timing').boundingBox(),b=await m.locator('.mini').boundingBox();
  assert.ok(a.y+a.height<=568&&a.x+a.width<=b.x+1,'timing box fits beside the map');
  assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});
