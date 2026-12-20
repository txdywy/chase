import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {startServer} from '../scripts/serve.mjs';
import {dateSeed,makeRoute} from '../public/x/route.js';

test('Chase X works at desktop and narrow iPhone sizes, with restart and pause', {timeout:45000}, async () => {
  const server=await startServer();
  const origin='http://127.0.0.1:'+server.address().port;
  const url=origin+'/x/';
  let browser;
  try {
    browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:{});
    const errors=[];
    const desktop=await browser.newPage({viewport:{width:1280,height:760}});
    desktop.on('pageerror', e=>errors.push(String(e)));
    const now=new Date('2026-12-16T07:00:00Z');
    await desktop.clock.setFixedTime(now);
    const res=await desktop.goto(url);
    assert.equal(res.status(),200);
    await desktop.getByRole('heading',{name:'夜班特快'}).waitFor();
    assert.equal(await desktop.getByRole('link',{name:'返回原版'}).getAttribute('href'),'/chase/');
    assert.equal(await desktop.locator('#road').evaluate(c=>c.getContext('2d').getImageData(20,20,1,1).data[3]),255);
    await desktop.getByRole('button',{name:'出发'}).click();
    await desktop.keyboard.press('ArrowLeft');
    await desktop.keyboard.press('ArrowRight');
    await desktop.keyboard.press('Escape');
    await desktop.getByRole('heading',{name:'歇口气'}).waitFor();
    const paused=await desktop.locator('#distance').textContent();
    await desktop.waitForTimeout(150);
    assert.equal(await desktop.locator('#distance').textContent(),paused);
    // Steer into the first obstacle. The fixed day layout makes this deterministic.
    const gen=makeRoute(dateSeed(now));gen();const blocked=gen().blocks[0];
    await desktop.getByRole('button',{name:'继续滑'}).click();
    if(blocked!==1) await desktop.keyboard.press(blocked===0?'ArrowLeft':'ArrowRight');
    await desktop.getByRole('button',{name:'再滑一局'}).waitFor({timeout:12000});
    assert.ok(Number(await desktop.locator('#final-dist').textContent())>=120);
    await desktop.getByRole('button',{name:'再滑一局'}).click();
    assert.equal(await desktop.locator('#finish').isVisible(),false);
    const mobile=await browser.newPage({viewport:{width:320,height:568},deviceScaleFactor:2,isMobile:true,hasTouch:true});
    mobile.on('pageerror', e=>errors.push(String(e)));
    await mobile.goto(url);
    assert.ok(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await mobile.getByRole('button',{name:'出发'}).tap();
    const touch=await mobile.context().newCDPSession(mobile);
    await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:150,y:310}]});
    await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:205,y:310}]});
    await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await mobile.getByRole('button',{name:'向右换道'}).tap();
    await mobile.getByRole('button',{name:'向左换道'}).tap();
    await mobile.getByRole('button',{name:'暂停'}).tap();
    await mobile.getByRole('button',{name:'继续滑'}).tap();
    assert.deepEqual(errors,[]);
  } finally {
    await browser?.close();await new Promise(resolve=>server.close(resolve));
  }
});
