// The 名车车库 in pictures: every road car in the garage and in the studio, in its finishes.
import test from 'node:test';
import assert from 'node:assert/strict';
import {startServer} from '../scripts/serve.mjs';
import {open,shot} from './f1-shots.mjs';

test('F1 road cars in the garage and the studio: angles, finishes, the open bonnet, drag to look round', {timeout:900000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 let browser;
 try{
  browser=await open();
  const errors=[],dctx=await browser.newContext({viewport:{width:1280,height:720}}),d=await dctx.newPage();
  d.on('pageerror',e=>errors.push(String(e)));
  await d.goto(url+'?q=high');
  await d.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:15000});
  // 名车车库: each road car in the garage and from the side in the studio.
  // The studio stills need the final pose. SwiftShader can queue the entire
  // hood animation while it is still drawing the first close-up. Only this
  // gallery uses reduced motion. The timed driving samples use other contexts.
  await d.emulateMedia({reducedMotion:'reduce'});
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
   // The other finishes: the last one drawn is a livery on every car but the GT500, which has three.
   assert.equal(await d.locator('#road-art').isVisible(),id!=='104');
   await d.locator(id==='104'?'#road-alt':'#road-art').click();
   assert.equal(await d.locator('#road-finish [aria-pressed=true]').count(),1);
   await d.getByRole('dialog').getByRole('button',{name:'尾翼',exact:true}).click();await d.waitForTimeout(250);
   await shot(d,'f1-road-'+id+'-art');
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
  assert.equal(await d.locator('#road-art').getAttribute('aria-pressed'),'true','the finish is remembered');
  await d.locator('#road-stock').click();
  assert.equal(await d.locator('#road-art').getAttribute('aria-pressed'),'false');
  assert.deepEqual(errors,[]);
 }finally{
  await browser?.close();await new Promise(r=>server.close(r));
 }
});
