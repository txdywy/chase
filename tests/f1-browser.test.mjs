import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {startServer} from '../scripts/serve.mjs';

const startButton=p=>p.getByRole('button',{name:'发车',exact:true});
const tilt=p=>p.locator('#steering').evaluate(e=>parseFloat(e.style.left)||50);

test('F1 garage, retry, 3D start, hand steering, pause and mobile layout', {timeout:150000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
 let browser;
 try{
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args});
  const p=await browser.newPage({viewport:{width:1180,height:760},reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.addInitScript(()=>{
   window.decalUploads=0;
   const upload=WebGL2RenderingContext.prototype.texImage2D;
   WebGL2RenderingContext.prototype.texImage2D=function(...a){
    if(a[2]===this.SRGB8_ALPHA8&&a[5] instanceof HTMLCanvasElement){
     if(a[5].width===512&&a[5].height===256)window.decalUploads++;
    }
    return upload.apply(this,a);
   };
  });
  let fail=true;
  await p.route('**/data/Shanghai.csv?*',r=>{if(fail){fail=false;return r.abort();}return r.continue();});
  assert.equal((await p.goto(url)).status(),200);
  await startButton(p).waitFor({timeout:10000});
  assert.equal(await p.locator('html').getAttribute('data-renderer'),'full');
  assert.equal(await p.locator('#team optgroup').first().locator('option').count(),11);
  assert.equal(await p.locator('#team option').count(),15,'11 F1 cars and 4 road cars');
  for(const [team,no] of [1,63,3,16,30,87,55,14,27,77,10].entries()){
   await p.locator('#team').selectOption(String(team));
   assert.equal(await p.locator('#team-meta [data-car-number]').getAttribute('data-car-number'),String(no));
  }
  assert.equal(await p.evaluate(()=>window.decalUploads),11);
  await p.locator('#team').selectOption('0');
  assert.equal(await p.evaluate(()=>window.decalUploads),11,'repeat selections reuse the uploaded atlas');
  await p.getByRole('button',{name:'上海 · 中国'}).click();
  await p.getByRole('button',{name:'重试',exact:true}).waitFor({timeout:9000});
  await p.getByRole('button',{name:'重试',exact:true}).click();
  await startButton(p).waitFor({timeout:10000});
  assert.equal(await p.getByRole('button',{name:'上海 · 中国'}).getAttribute('aria-pressed'),'true');
  await p.locator('#team').selectOption('3');
  assert.match(await p.locator('#team-meta').innerText(),/Ferrari/);
  await p.locator('#mode').selectOption('trial');
  await startButton(p).click();
  await p.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>15,null,{timeout:60000});
  assert.equal(await p.locator('#course-hud').innerText(),'上海');
  await p.keyboard.down('ArrowRight');
  await p.waitForFunction(()=>parseFloat(document.querySelector('#steering').style.left)>72,null,{timeout:6500});
  await p.keyboard.up('ArrowRight');
  await p.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('#steering').style.left)-50)<9,null,{timeout:6500});
  // Run off the road on purpose, then drive back with the opposite lock.
  await p.keyboard.down('ArrowRight');
  await p.waitForFunction(()=>/越界|贴墙|已放回/.test(document.querySelector('#track-state').textContent),null,{timeout:20000});
  await p.keyboard.up('ArrowRight');
  assert.match(await p.locator('#track-state').innerText(),/往左|已放回/);
  await p.keyboard.down('ArrowLeft');
  await p.waitForFunction(()=>/赛道内|已放回|直线低阻|BOOST/.test(document.querySelector('#track-state').textContent),null,{timeout:20000});
  await p.keyboard.up('ArrowLeft');
  await p.keyboard.press('KeyC');assert.equal(await p.locator('#camera').textContent(),'车头');
  await p.keyboard.press('Escape');await p.getByRole('heading',{name:'暂停进站'}).waitFor();
  const t=await p.locator('#time').innerText();await p.waitForTimeout(200);assert.equal(await p.locator('#time').innerText(),t);
  await p.getByRole('button',{name:'继续比赛'}).click();
  await p.keyboard.press('Escape');await p.getByRole('button',{name:'返回车库'}).click();
  // 名车车库: a road car with its real figures, driven in a race with another road car on the F1 grid.
  await p.locator('#team').selectOption('100');
  assert.match(await p.locator('#team-meta').innerText(),/478 PS[\s\S]*0–100 4\.7/);
  assert.equal(await p.locator('#guests button[data-key="f40"]').isDisabled(),true,'your own car is not a rival');
  assert.equal(await p.locator('#mode option[value="real"]').isDisabled(),true,'真实正赛 stays F1 only');
  const amg=p.locator('#guests button[data-key="amg"]');
  if(await amg.getAttribute('aria-pressed')!=='true')await amg.click();
  assert.equal(await amg.getAttribute('aria-pressed'),'true');
  await p.locator('#mode').selectOption('race');
  await startButton(p).click();
  await p.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>40,null,{timeout:60000});
  assert.match(await p.locator('#gear').innerText(),/^[1-5]$/);
  assert.match(await p.locator('#assist-note').innerText(),/5 速手动/);
  assert.equal(await p.locator('#pit').isHidden(),true,'road cars do not pit');
  assert.match(await p.locator('#place').innerText(),/^P\d \/ 8$/);
  await p.keyboard.press('Escape');await p.getByRole('button',{name:'返回车库'}).click();
  await amg.click();assert.equal(await amg.getAttribute('aria-pressed'),'false');
  await p.locator('#team').selectOption('0');
  await p.close();
  const m=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  m.on('pageerror',e=>errors.push(String(e)));
  await m.goto(url);await startButton(m).waitFor({timeout:10000});
  await m.getByRole('button',{name:'看涂装'}).tap();
  const dialog=m.getByRole('dialog');
  await dialog.waitFor({state:'visible'});
  assert.match(await dialog.innerText(),/#1 Lando Norris|#1  Lando Norris/);
  for(const angle of ['侧面','尾翼','车头']){
   const control=dialog.getByRole('button',{name:angle,exact:true});
   await control.tap();assert.equal(await control.getAttribute('aria-pressed'),'true');
  }
  await dialog.getByRole('button',{name:'返回车库'}).tap();
  await dialog.waitFor({state:'hidden'});
  // The four-lap race is a race too: positions show, not TIME TRIAL.
  await m.locator('#mode').selectOption('gp');
  await startButton(m).tap();
  await m.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>9,null,{timeout:24000});
  assert.match(await m.locator('#place').innerText(),/^P\d \/ 8$/);
  const map=await m.locator('#map').boundingBox();assert.ok(map.width>0);
  const a=await m.locator('.wordmark').boundingBox(),b=await m.locator('.cluster').boundingBox();assert.ok(a.x+a.width<=b.x+1);
  assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  // No selection highlight, tap flash or long-press menu: the game owns its touches.
  assert.deepEqual(await m.evaluate(()=>{const a=getComputedStyle(document.getElementById('app')),h=getComputedStyle(document.documentElement);
   return [a.userSelect||a.webkitUserSelect,h.webkitTapHighlightColor,getComputedStyle(document.getElementById('brake')).webkitTouchCallout||'none'];}),['none','rgba(0, 0, 0, 0)','none']);
  await m.evaluate(()=>{window.touchLog=[];addEventListener('touchstart',e=>touchLog.push(e.target.id||e.target.className,e.defaultPrevented),{passive:true});
   window.menus=0;addEventListener('contextmenu',e=>{if(!e.defaultPrevented)menus++;});});
  const c=await m.context().newCDPSession(m);
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:130,y:220}]});
  assert.deepEqual(await m.evaluate(()=>touchLog),['world',true]);
  await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:198,y:220}]});
  await m.waitForFunction(()=>parseFloat(document.querySelector('#steering').style.left)>65,null,{timeout:6500});
  await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await m.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('#steering').style.left)-50)<9,null,{timeout:6500});
  assert.ok(Math.abs(await tilt(m)-50)<10);
  const touch=(type,touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
  const center=async (id,touchID)=>{const r=await m.locator(id).boundingBox();
    return {id:touchID,x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)};
  };
  async function twoThumbs(pedal, pedalFirst, releaseType='touchEnd'){
    const foot=await center('#'+pedal,11);
    const hand={id:12,x:122,y:230};
    const turn={...hand,x:197};
    const first=pedalFirst?foot:hand;
    const both=[foot,hand];
    await touch('touchStart',[first]);
    await touch('touchStart',both);
    await touch('touchMove',[foot,turn]);
    await m.waitForFunction(id=>document.getElementById(id).classList.contains('on')&&parseFloat(document.querySelector('#steering').style.left)>70,pedal,{timeout:5000});
    // A third touch must not take over from the steering pointer.
    const extra={id:13,x:126,y:270};
    await touch('touchStart',[foot,turn,extra]);
    await touch('touchMove',[foot,turn,{...extra,x:50}]);
    await m.waitForTimeout(160);
    assert.ok(await tilt(m)>65);
    await touch(releaseType,[]);
    await m.waitForFunction(id=>!document.getElementById(id).classList.contains('on')&&Math.abs(parseFloat(document.querySelector('#steering').style.left)-50)<9,pedal,{timeout:5000});
  }
  await twoThumbs('brake',true);
  await twoThumbs('brake',false);
  await twoThumbs('boost',true,'touchCancel');
  await twoThumbs('boost',false);
  // A long press that wanders over the HUD text selects nothing and opens no menu.
  await touch('touchStart',[{id:21,x:60,y:300}]);
  await m.dispatchEvent('#world','contextmenu');
  await touch('touchMove',[{id:21,x:240,y:120}]);await m.waitForTimeout(700);await touch('touchEnd',[]);
  assert.equal(await m.evaluate(()=>String(getSelection())),'');
  assert.equal(await m.evaluate(()=>window.menus),0);
  assert.ok((await m.evaluate(()=>touchLog)).every((v,i,a)=>i%2===0||v===true),'every game touch is claimed by the game');
  const tapCDP=async (control)=>{const r=await control.boundingBox();assert.ok(r);
    await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});
    await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  await tapCDP(m.getByRole('button',{name:'暂停',exact:true}));
  await m.getByRole('heading',{name:'暂停进站'}).waitFor({timeout:5000});
  await tapCDP(m.getByRole('button',{name:'继续比赛'}));
  await m.getByRole('heading',{name:'暂停进站'}).waitFor({state:'hidden',timeout:5000});
  // Pit stop: open the tyre picker, choose mediums, and the button shows the plan; a tap cancels it.
  assert.match(await m.locator('#tyre-wear').innerText(),/中胎 \d+%/);
  assert.match(await m.locator('#fuel-hud').innerText(),/油/);
  await tapCDP(m.locator('#pit'));
  await m.locator('#pit-pick').waitFor({state:'visible',timeout:5000});
  await tapCDP(m.locator('#pit-pick button[data-c="H"]'));
  await m.waitForFunction(()=>document.querySelector('#pit').textContent.includes('进站换硬'),null,{timeout:5000});
  assert.equal(await m.locator('#pit-pick').isHidden(),true);
  await tapCDP(m.locator('#pit'));
  await m.waitForFunction(()=>document.querySelector('#pit').textContent==='进站换胎',null,{timeout:5000});
  assert.deepEqual(errors,[]);
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});
