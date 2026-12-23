import test from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {startServer} from '../scripts/serve.mjs';
import {ROAD_CARS} from '../public/f1/src/garage-data.js';

const startButton=p=>p.getByRole('button',{name:'发车',exact:true});
const tilt=p=>p.locator('#steering').evaluate(e=>parseFloat(e.style.left)||50);
// Waits until fn(arg) holds within `game` seconds of the game's own driving clock (run.t), however
// slowly the page draws: below 18 fps the simulation takes at most 55 ms a frame, so on the CI's
// software renderer a game second can take several real ones. Fails as soon as that much game time
// has passed without it (or after `cap` real milliseconds with the clock stopped).
async function withinGame(p,fn,game,arg=null,cap=180000){
 const t0=await p.evaluate(()=>window.__run().t);
 await p.waitForFunction(([src,t0,game,arg])=>{
  if((0,eval)('('+src+')')(arg))return true;
  const t=window.__run().t;if(t-t0>game)throw new Error('not within '+game+' s of game time (now '+(t-t0).toFixed(2)+' s)');
  return false;
 },[String(fn),t0,game,arg],{timeout:cap,polling:50});
}

test('F1 garage, settings, retry, 3D start, hand steering, cameras, pause, pit stop and mobile layout', {timeout:600000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
 let browser;
 try{
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args});
  const p=await browser.newPage({viewport:{width:1180,height:760},reducedMotion:'reduce'});
  const errors=[],audioWarnings=[];p.on('pageerror',e=>errors.push(String(e)));
  p.on('console',m=>{if(/AudioContext|autoplay/i.test(m.text()))audioWarnings.push(m.text());});
  await p.addInitScript(()=>{
   // (the music, which holds the shared audio context awake, is off here so the sound's own
   // lifecycle shows; it is switched on in the garage at the end, and f1-music-browser covers it)
   if(!localStorage.getItem('chase-formula26-prefs-v1'))localStorage.setItem('chase-formula26-prefs-v1',JSON.stringify({music:'off'}));
   window.decalUploads=0;
   const upload=WebGL2RenderingContext.prototype.texImage2D;
   WebGL2RenderingContext.prototype.texImage2D=function(...a){
    if(a[2]===this.RGBA8&&a[5] instanceof HTMLCanvasElement){
     if(a[5].width===1024&&a[5].height===512)window.decalUploads++;
    }
    return upload.apply(this,a);
   };
  });
  let fail=true;
  await p.route('**/data/Shanghai.csv?*',r=>{if(fail){fail=false;return r.abort();}return r.continue();});
  // Test hooks: the race state, to jump to the flag, and the sound.
  await p.route('**/f1/src/main.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+'\n;window.__race=()=>current;window.__run=()=>run;window.__audio=()=>audio;window.__music=()=>music;'});});
  assert.equal((await p.goto(url)).status(),200);
  await startButton(p).waitFor({timeout:10000});
  // Sound is on by default, but nothing is created before the first tap or key (no autoplay warning).
  const sound=()=>p.evaluate(()=>window.__audio().state);
  assert.equal(await p.locator('#audio').textContent(),'声音开');assert.equal(await sound(),'none');
  assert.equal(await p.locator('html').getAttribute('data-renderer'),'full');
  assert.equal(await p.locator('#team optgroup').first().locator('option').count(),11);
  assert.equal(await p.locator('#team option').count(),11+ROAD_CARS.length,'eleven F1 cars and every road car');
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
  // Race settings persist with the older fields.
  await p.locator('#difficulty').selectOption('hard');
  await p.getByRole('group',{name:'圈数'}).getByRole('button',{name:'3',exact:true}).click();
  await p.locator('#grid').selectOption('1');
  await p.locator('#tyre').selectOption('S');
  const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('chase-formula26-prefs-v1')));
  assert.equal(saved.tyre,'S');assert.match(await p.locator('#team-meta').innerText(),/护胎 [●○]{5}/);
  assert.equal(saved.difficulty,'hard');assert.equal(saved.laps,3);assert.equal(saved.grid,1);assert.equal(saved.car,3);assert.equal(saved.track,2);
  await p.locator('#mode').selectOption('trial');
  assert.ok(await p.locator('#difficulty').isHidden(),'race-only settings hide in a time trial');
  assert.equal(await sound(),'suspended','a tap in the garage unlocks the sound and leaves it suspended');
  await startButton(p).click();
  await p.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>15,null,{timeout:60000});
  assert.equal(await p.locator('#course-hud').innerText(),'上海');
  await p.waitForFunction(()=>window.__audio().state==='running',null,{timeout:3000});
  await p.keyboard.down('ArrowRight');
  await p.waitForFunction(()=>parseFloat(document.querySelector('#steering').style.left)>72,null,{timeout:6500});
  await p.keyboard.up('ArrowRight');
  await p.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('#steering').style.left)-50)<9,null,{timeout:6500});
  // A game screen, not a document: a mouse drag that starts on the timing tower or the top bar steers
  // and selects nothing, nor do a double click or Ctrl+A, and a right click opens no menu.
  const selected=q=>q.evaluate(()=>getSelection().toString());
  for(const sel of ['#time','.wordmark']){
   const r=await p.locator(sel).boundingBox(),x=r.x+r.width/2,y=r.y+r.height/2;
   await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+170,y+90,{steps:8});
   await p.waitForFunction(()=>parseFloat(document.querySelector('#steering').style.left)>72,null,{timeout:6500});
   await p.mouse.up();assert.equal(await selected(p),'','a mouse drag from '+sel+' selects nothing');
   await p.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('#steering').style.left)-50)<9,null,{timeout:6500});
  }
  const tower=await p.locator('#time').boundingBox();
  await p.mouse.dblclick(tower.x+10,tower.y+tower.height/2);await p.keyboard.press('Control+a');
  assert.equal(await selected(p),'','no double-click or select-all selection on the HUD');
  assert.equal(await p.locator('#world').evaluate(e=>e.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true}))),false,'no context menu while driving');
  // (#15) Off the road on purpose with the keys, then back: the hint names the way to steer.
  const off="/草地|砂石|越界/.test(document.querySelector('#track-state').textContent)";
  await p.keyboard.down('ArrowRight');await p.waitForFunction(off,null,{timeout:20000});await p.keyboard.up('ArrowRight');
  await p.waitForFunction('!('+off+')||/回赛道|回正|倒车/.test(document.querySelector("#hint").textContent)',null,{timeout:60000});
  const way=await p.locator('#hint').innerText(),key=/←/.test(way)?'ArrowLeft':/→/.test(way)?'ArrowRight':null;
  if(await p.evaluate(off))assert.match(way,/(按 [←→] \/ [AD]|回正) · 回赛道|倒车/,'the rejoin hint while off the road: '+way);
  if(key)await p.keyboard.down(key);
  await p.waitForFunction('!('+off+')',null,{timeout:20000});
  if(key)await p.keyboard.up(key);
  // Camera cycle: chase -> onboard -> T-cam -> chase.
  for(const name of ['车载','车顶','追尾']){await p.keyboard.press('KeyC');assert.equal(await p.locator('#camera').textContent(),name);}
  await p.keyboard.press('KeyC');
  // L toggles the racing-line overlay (and the garage setting with it).
  const line=await p.locator('#line').isChecked();await p.keyboard.press('KeyL');assert.equal(await p.locator('#line').isChecked(),!line);
  // A mouse click on a HUD button leaves no focus behind: Space still brakes and never presses it.
  const cam0=await p.locator('#camera').textContent();await p.locator('#camera').click();const cam=await p.locator('#camera').textContent();assert.notEqual(cam,cam0);
  await p.keyboard.down('Space');await withinGame(p,()=>window.__race().brake>.4,2);
  await p.keyboard.up('Space');await p.waitForTimeout(100);
  assert.equal(await p.locator('#camera').textContent(),cam);assert.equal(await p.evaluate(()=>document.activeElement===document.body),true);
  await p.locator('#camera').click();
  // A stray Tab while driving rings no HUD button and never leaves the page (which would pause);
  // the pointer-only pedals are no Tab stops.
  for(let i=0;i<3;i++)await p.keyboard.press('Tab');
  assert.deepEqual(await p.evaluate(()=>[document.activeElement===document.body,document.querySelector('#app').dataset.view,['left','right','brake','boost'].map(id=>document.getElementById(id).tabIndex)]),[true,'race',[-1,-1,-1,-1]]);
  // 暂停 becomes 继续 in the same place (the top bar keeps its shape): a second click on the same
  // point resumes and never lands on 声音.
  const snd=await p.locator('#audio').textContent(),pb=await p.locator('#pause').boundingBox(),px=pb.x+pb.width/2,py=pb.y+pb.height/2;
  await p.mouse.click(px,py);await p.getByRole('heading',{name:'比赛暂停'}).waitFor();
  assert.deepEqual(await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return [e.id,e.textContent];},[px,py]),['pause','继续']);
  await p.mouse.click(px,py);await p.getByRole('heading',{name:'比赛暂停'}).waitFor({state:'hidden'});
  assert.deepEqual([await p.locator('#audio').textContent(),await p.locator('#pause').textContent()],[snd,'暂停']);
  // Off the track: nose into a barrier and stopped, ↓ held selects R (on the dash) and backs out;
  // stuck there for about 3 s, 回到赛道 appears with a hint, and R puts the car back on the track.
  const park=pg=>pg.evaluate(()=>{const g=window.__race(),t=g.track,L=t.layout,n=t.p.length;let i=Math.floor((g.s%t.length+t.length)%t.length/t.delta)+30;
   for(;!L.curv[i%n];i++);i%=n;const sd=L.outside[i];
   Object.assign(g,{s:g.s+((i*t.delta-g.s)%t.length+t.length)%t.length,x:sd*(L.bound[sd>0?1:0][i]-.01),yaw:sd*1.5,v:0,r:0,steerAssist:false});});
  await park(p);await p.keyboard.down('ArrowDown');
  await withinGame(p,()=>document.querySelector('#gear').textContent==='R'&&document.querySelector('#track-state').textContent==='倒车'&&window.__race().rev,3.5);
  await p.keyboard.up('ArrowDown');
  await park(p);assert.ok(await p.locator('#recover').isHidden());
  // (STUCK: 3 s of game time standing still, then 回到赛道 appears)
  // (the button and its hint, which the HUD refreshes on its own beat)
  await withinGame(p,()=>!document.querySelector('#recover').hidden&&/按 R 回到赛道/.test(document.querySelector('#hint').textContent),3.8);assert.equal(await p.locator('#recover-key').textContent(),'R');
  await p.keyboard.press('KeyR');await p.locator('#recover').waitFor({state:'hidden',timeout:3000});
  assert.equal(await p.evaluate(()=>{const g=window.__race();return g.resets===1&&!g.rgear&&Math.cos(g.yaw)>.9&&g.steerAssist===false;}),true);
  // (the flag line refreshes on the HUD's 100 ms beat, after the button: waited for in game time)
  await withinGame(p,()=>/回到赛道/.test(document.querySelector('#flag').textContent),1);
  await p.evaluate(()=>{window.__race().steerAssist=true;});
  await p.keyboard.press('Escape');await p.getByRole('heading',{name:'比赛暂停'}).waitFor();
  // (paused from the keyboard, the focused 继续比赛 shows its ring)
  assert.deepEqual(await p.evaluate(()=>[document.activeElement.id,getComputedStyle(document.activeElement).outlineStyle]),['resume','solid']);
  const t=await p.locator('#time').innerText();await p.waitForTimeout(200);assert.equal(await p.locator('#time').innerText(),t);
  await p.waitForFunction(()=>window.__audio().state==='suspended',null,{timeout:3000});
  await p.getByRole('button',{name:'继续比赛'}).click();
  await p.waitForFunction(()=>window.__audio().state==='running',null,{timeout:3000});
  await p.waitForFunction(t=>document.querySelector('#time').textContent!==t,t,{timeout:20000});
  // Restart from the pause menu: a fresh run, the clock back at zero.
  await p.keyboard.press('Escape');await p.getByRole('button',{name:'重新开始'}).click();
  await p.getByRole('heading',{name:'比赛暂停'}).waitFor({state:'hidden'});
  assert.equal(await p.locator('#time').innerText(),'0:00.000');
  // Braking over the line never skips the results: Space held (auto-repeat) across the flag and
  // released on the result screen, a fresh Space tap, then Enter once the results have settled.
  const view=()=>p.locator('#app').getAttribute('data-view');
  await p.waitForFunction(()=>window.__race().count<=0,null,{timeout:30000});
  await p.keyboard.down('Space');await p.evaluate(()=>{const g=window.__race();g.s=g.track.length-8;});
  for(let i=0;i<80&&await view()!=='result';i++){await p.keyboard.down('Space');await p.waitForTimeout(50);}
  assert.equal(await view(),'result');assert.equal(await p.evaluate(()=>document.activeElement.id),'result-title');
  assert.equal(await sound(),'running','the flag fanfare plays over the results');
  for(let i=0;i<4;i++){await p.keyboard.down('Space');await p.waitForTimeout(50);}
  await p.keyboard.up('Space');await p.keyboard.press('Space');await p.waitForTimeout(150);
  assert.equal(await view(),'result');
  await p.waitForFunction(()=>document.activeElement.id==='again',null,{timeout:5000});
  await p.keyboard.press('Space');await p.waitForTimeout(150);assert.equal(await view(),'result');
  await p.waitForFunction(()=>window.__audio().state==='suspended',null,{timeout:4000});
  await p.keyboard.press('Enter');await p.waitForFunction(()=>document.querySelector('#app').dataset.view==='race',null,{timeout:5000});
  assert.equal(await p.locator('#time').innerText(),'0:00.000');
  await p.keyboard.press('Escape');await p.getByRole('button',{name:'返回车库'}).click();
  // 名车车库: a road car with its real figures, driven in a race with another road car on the F1 grid.
  await p.locator('#team').selectOption('100');
  assert.match(await p.locator('#team-meta').innerText(),/478 PS[\s\S]*0–100 4\.7/);
  assert.equal(await p.locator('#guests').isHidden(),true,'no guests in a time trial');
  await p.locator('#mode').selectOption('race');
  assert.equal(await p.locator('#guests button[data-key="f40"]').isDisabled(),true,'your own car is not a rival');
  assert.equal(await p.locator('#tyre').isDisabled(),true,'road tyres only');
  const amg=p.locator('#guests button[data-key="amg"]');
  if(await amg.getAttribute('aria-pressed')!=='true')await amg.click();
  assert.equal(await amg.getAttribute('aria-pressed'),'true');
  await p.getByRole('button',{name:'看涂装'}).click();
  assert.match(await p.getByRole('dialog').innerText(),/法拉利 F40[\s\S]*1987 · 2\.9 L/);
  await p.getByRole('dialog').getByRole('button',{name:'返回车库'}).click();
  await startButton(p).click();
  assert.equal(await p.evaluate(()=>document.querySelector('#lights').classList.contains('out')),false,'no stale GO signal from the time trial');
  await p.waitForFunction(()=>document.querySelector('#lights')?.classList.contains('out'),null,{timeout:60000});
  await p.keyboard.press('ArrowUp');
  await p.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>40,null,{timeout:60000});
  assert.match(await p.locator('#gear').innerText(),/^[1-5]$/);
  assert.match(await p.locator('#ers-mode').innerText(),/5 速手动/);
  assert.equal(await p.locator('#pit').isHidden(),true,'road cars do not pit');
  assert.equal(await p.locator('#boost').isHidden(),true,'no hybrid, no BOOST');
  assert.match(await p.locator('#tyre-wear').innerText(),/原厂轮胎/);
  assert.equal(await p.evaluate(()=>window.__race().players.filter(a=>a.team.road).map(a=>a.team.road.key).join()),'amg');
  await p.keyboard.press('Escape');await p.getByRole('button',{name:'返回车库'}).click();
  await amg.click();assert.equal(await amg.getAttribute('aria-pressed'),'false');
  await p.locator('#team').selectOption('3');await p.locator('#mode').selectOption('trial');
  // 声音 off is remembered (audio:'off'); nothing runs in the garage either way.
  await p.locator('#audio').click();assert.equal(await p.locator('#audio').textContent(),'声音关');
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('chase-formula26-prefs-v1')).audio),'off');
  await p.waitForFunction(()=>window.__audio().state==='suspended',null,{timeout:3000});
  // ♪ 音乐 on: the garage track plays on the same context (kept awake while sound is off); off again, it sleeps.
  await p.locator('#music').click();assert.equal(await p.locator('#music').getAttribute('aria-pressed'),'true');
  await p.waitForFunction(()=>window.__audio().state==='running'&&window.__music().notes>8,null,{timeout:5000});
  assert.equal(await p.evaluate(()=>window.__music().scene),'garage');
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('chase-formula26-prefs-v1')).music),'on');
  await p.locator('#music').click();
  await p.waitForFunction(()=>window.__audio().state==='suspended',null,{timeout:3000});
  assert.deepEqual(audioWarnings,[],'no autoplay warnings');
  await p.close();
  const m=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  m.on('pageerror',e=>errors.push(String(e)));
  await m.route('**/f1/src/main.js*',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text())+'\n;window.__race=()=>current;window.__run=()=>run;'});});
  await m.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');
   localStorage.setItem('chase-formula26-prefs-v1',JSON.stringify({track:0,car:0,mode:'race',assist:true,equal:true,sound:false}));
   localStorage.setItem('chase-formula26-best-v1:Monza:race:equal:assist','200.5');});
  await m.goto(url);await startButton(m).waitFor({timeout:10000});
  assert.equal(await m.locator('#equal').isChecked(),true,'old saved settings still load');
  assert.equal(await m.locator('#audio').textContent(),'声音开','sound is on by default (the old sound:false is not read)');
  assert.equal(await m.locator('#difficulty').inputValue(),'medium');
  assert.match(await m.locator('#best-note').innerText(),/3:20\.500/,'old personal bests still show');
  assert.ok(await m.locator('#throttle-row').isHidden(),'touch screens keep the automatic throttle');
  await m.getByRole('button',{name:'看涂装'}).tap();
  const dialog=m.getByRole('dialog');
  await dialog.waitFor({state:'visible'});
  // (the modal dialog too: the browser's own sheet makes a modal dialog selectable again)
  assert.deepEqual(await m.evaluate(()=>['#livery-dialog','#livery-title','#close-livery','#side-livery'].map(s=>getComputedStyle(document.querySelector(s)).userSelect)),Array(4).fill('none'));
  assert.match(await dialog.innerText(),/#1 Lando Norris|#1  Lando Norris/);
  for(const angle of ['侧面','尾翼','车头']){
   const control=dialog.getByRole('button',{name:angle,exact:true});
   await control.tap();assert.equal(await control.getAttribute('aria-pressed'),'true');
  }
  await dialog.getByRole('button',{name:'返回车库'}).tap();
  await dialog.waitFor({state:'hidden'});
  await startButton(m).tap();
  // The launch is the driver's: a hint under the red lights, the car waits after lights out until
  // a tap on the picture.
  await m.waitForFunction(()=>document.querySelector('#lights .on'),null,{timeout:24000});
  assert.equal(await m.locator('#hint').innerText(),'灯灭后 点击屏幕 起步');
  await m.waitForFunction(()=>document.querySelector('#lights').classList.contains('out'),null,{timeout:30000});
  await m.waitForTimeout(400);
  assert.equal(await m.locator('#speed').innerText(),'0');assert.equal(await m.locator('#hint').innerText(),'起步！点击屏幕');
  await m.touchscreen.tap(160,260);
  await withinGame(m,()=>/^起步反应 \d\.\d\d 秒/.test(document.querySelector('#hint').textContent),3);
  await m.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>9,null,{timeout:24000});
  assert.equal(await m.locator('#pen').innerText(),'','no penalty for a launch after the lights');
  // Tyres, fuel and condition in the timing tower, readable (10.5 px at least) and inside it.
  assert.match(await m.locator('#tyre-wear').innerText(),/^中胎 \d+%/);
  assert.match(await m.locator('#fuel-hud').innerText(),/^油 [+−]\d\.\d 圈$/);assert.equal(await m.locator('#car-hud').innerText(),'车况 100%');
  const tw=await m.locator('.tower').boundingBox(),st=await m.locator('#stint').boundingBox();
  assert.ok(st.x>=tw.x&&st.x+st.width<=tw.x+tw.width+.5&&st.y+st.height<=tw.y+tw.height+.5,'stint inside the tower');
  assert.ok(await m.locator('#fuel-hud').evaluate(e=>parseFloat(getComputedStyle(e).fontSize))>=10.5);
  const map=await m.locator('#map').boundingBox();assert.ok(map.width>0);
  const a=await m.locator('.wordmark').boundingBox(),b=await m.locator('.cluster').boundingBox();assert.ok(a.x+a.width<=b.x+1);
  assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const c=await m.context().newCDPSession(m);
  await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:130,y:220}]});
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
    await withinGame(m,id=>document.getElementById(id).classList.contains('on')&&parseFloat(document.querySelector('#steering').style.left)>70,2,pedal);
    // A third touch must not take over from the steering pointer.
    const extra={id:13,x:126,y:270};
    await touch('touchStart',[foot,turn,extra]);
    await touch('touchMove',[foot,turn,{...extra,x:50}]);
    await m.waitForTimeout(160);
    assert.ok(await tilt(m)>65);
    await touch(releaseType,[]);
    await withinGame(m,id=>!document.getElementById(id).classList.contains('on')&&Math.abs(parseFloat(document.querySelector('#steering').style.left)-50)<9,2,pedal);
  }
  await twoThumbs('brake',true);
  await twoThumbs('brake',false);
  await twoThumbs('boost',true,'touchCancel');
  await twoThumbs('boost',false);
  // Nothing on the HUD gets the tap flash, a selection or a menu, and none of it is a dead zone for
  // the steering: a drag that starts on the timing tower or the top bar steers, a long press on HUD
  // text selects nothing, and no button keeps the focus after a tap.
  const unselected=()=>m.evaluate(()=>getSelection().type==='None'&&getSelection().toString()==='');
  // (#15) The game owns its touches: every touch on the picture or the HUD (buttons aside) is claimed.
  await m.evaluate(()=>{window.touchLog=[];addEventListener('touchstart',e=>{if(e.target.closest('#world,#race-ui')&&!e.target.closest('button'))touchLog.push(e.defaultPrevented);},{passive:true});});
  assert.deepEqual(await m.evaluate(()=>['#time','.wordmark','#brake','#camera','#world'].map(s=>{const c=getComputedStyle(document.querySelector(s));return c.userSelect+' '+c.webkitTapHighlightColor;})),Array(5).fill('none rgba(0, 0, 0, 0)'));
  assert.deepEqual(await m.evaluate(()=>[getComputedStyle(document.querySelector('#app')).touchAction,getComputedStyle(document.querySelector('#camera')).touchAction]),['none','none'],'nothing pans or zooms while driving');
  for(const id of ['#time','.wordmark']){
   const r=await center(id,21);
   await touch('touchStart',[r]);for(let i=1;i<=5;i++)await touch('touchMove',[{...r,x:r.x+i*14}]);
   await m.waitForFunction(()=>parseFloat(document.querySelector('#steering').style.left)>65,null,{timeout:6500});
   await touch('touchEnd',[]);assert.ok(await unselected(),'a drag from '+id+' selects nothing');
   await m.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('#steering').style.left)-50)<9,null,{timeout:6500});
  }
  for(const id of ['#time','.wordmark','#speed']){
   const r=await center(id,22);await touch('touchStart',[r]);await m.waitForTimeout(800);await touch('touchEnd',[]);
   assert.ok(await unselected(),'a long press on '+id+' selects nothing');
  }
  assert.equal(await m.locator('#time').evaluate(e=>e.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true}))),false,'no long-press menu while driving');
  const claimed=await m.evaluate(()=>touchLog);assert.ok(claimed.length>=4&&claimed.every(Boolean),'every game touch is claimed: '+claimed);
  const focusFree=async what=>assert.equal(await m.evaluate(()=>document.activeElement===document.body),true,what+' leaves no focus');
  for(const name of ['车载','车顶','追尾']){await m.locator('#camera').tap();assert.equal(await m.locator('#camera').textContent(),name);await focusFree('a tap on 镜头');}
  for(const id of ['#brake','#boost']){const r=await center(id,23);await touch('touchStart',[r]);await touch('touchEnd',[]);await focusFree('a tap on '+id);}
  const tapCDP=async (control)=>{const r=await control.boundingBox();assert.ok(r);
    await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});
    await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  await tapCDP(m.getByRole('button',{name:'暂停',exact:true}));
  await m.getByRole('heading',{name:'比赛暂停'}).waitFor({timeout:5000});
  // The tap pauses on release; the click the browser sends after it must not press 声音, which the
  // re-flowing top bar slides under the finger. The menu focuses 继续比赛 (for keyboards) without a ring.
  await m.waitForTimeout(150);assert.equal(await m.locator('#audio').textContent(),'声音开','the tap on 暂停 presses nothing else');
  assert.deepEqual(await m.evaluate(()=>[document.activeElement.id,getComputedStyle(document.activeElement).outlineStyle]),['resume','none']);
  await tapCDP(m.getByRole('button',{name:'继续比赛'}));
  await m.getByRole('heading',{name:'比赛暂停'}).waitFor({state:'hidden',timeout:5000});
  await focusFree('resuming with a tap');
  // A second tap on the same spot finds 继续 there (nothing moved under the finger): it resumes and
  // never turns on 声音. No click follows a tap at all, so nothing is left to swallow.
  const pz=await center('#pause',24);
  await touch('touchStart',[pz]);await touch('touchEnd',[]);
  await m.getByRole('heading',{name:'比赛暂停'}).waitFor({timeout:5000});
  assert.deepEqual(await m.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return [e.id,e.textContent];},[pz.x,pz.y]),['pause','继续']);
  await m.waitForTimeout(150);await touch('touchStart',[{...pz,id:25}]);await touch('touchEnd',[]);
  await m.getByRole('heading',{name:'比赛暂停'}).waitFor({state:'hidden',timeout:5000});
  assert.deepEqual(await m.evaluate(()=>[document.querySelector('#audio').textContent,document.querySelector('#pause').textContent]),['声音开','暂停']);
  // While one thumb steers, the other finger's tap on 镜头 works (the browser sends no click for it).
  const hold={id:26,x:110,y:300},held={...hold,x:170};
  await touch('touchStart',[hold]);await touch('touchMove',[held]);
  await m.waitForFunction(()=>parseFloat(document.querySelector('#steering').style.left)>62,null,{timeout:6500});
  const camA=await m.locator('#camera').textContent(),cz=await center('#camera',27);
  await touch('touchStart',[held,cz]);await touch('touchEnd',[cz]);await m.waitForTimeout(150);
  assert.notEqual(await m.locator('#camera').textContent(),camA,'a second finger taps 镜头 while steering');
  assert.ok(await tilt(m)>60,'the steering thumb keeps the wheel');
  await touch('touchEnd',[]);
  await m.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('#steering').style.left)-50)<9,null,{timeout:6500});
  // A finger on the picture just under 声音 (a real contact patch, which the browser's fuzzy tap
  // target hands to the button) steers and never toggles the sound.
  const ab=await m.locator('#audio').boundingBox(),fz={id:28,x:Math.round(ab.x+ab.width/2),y:Math.round(ab.y+ab.height+12),radiusX:20,radiusY:20};
  assert.equal(await m.evaluate(([x,y])=>document.elementFromPoint(x,y).id,[fz.x,fz.y]),'world');
  await touch('touchStart',[fz]);for(let i=1;i<=5;i++)await touch('touchMove',[{...fz,x:fz.x-i*14}]);
  await m.waitForFunction(()=>parseFloat(document.querySelector('#steering').style.left)<35,null,{timeout:6500});
  await touch('touchEnd',[]);await m.waitForTimeout(150);
  assert.equal(await m.locator('#audio').textContent(),'声音开','a touch beside 声音 does not press it');
  await m.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('#steering').style.left)-50)<9,null,{timeout:6500});
  // On a phone: the brake pedal held at a standstill reverses, and 回到赛道 is a big tap target.
  const parkM=()=>m.evaluate(()=>{const g=window.__race(),t=g.track,L=t.layout,n=t.p.length;let i=Math.floor((g.s%t.length+t.length)%t.length/t.delta)+30;
   for(;!L.curv[i%n];i++);i%=n;const sd=L.outside[i];
   Object.assign(g,{s:g.s+((i*t.delta-g.s)%t.length+t.length)%t.length,x:sd*(L.bound[sd>0?1:0][i]-.01),yaw:sd*1.5,v:0,r:0,steerAssist:false});});
  await parkM();const pedal=await center('#brake',23);await touch('touchStart',[pedal]);
  await withinGame(m,()=>document.querySelector('#gear').textContent==='R',3.5);await touch('touchEnd',[]);
  await parkM();await withinGame(m,()=>!document.querySelector('#recover').hidden,3.8);
  const rb=await m.locator('#recover').boundingBox();assert.ok(rb.height>=44&&rb.width>=120,'a big target');
  for(const id of ['#brake','#boost']){const o=await m.locator(id).boundingBox();assert.ok(rb.y+rb.height<=o.y||o.x+o.width<=rb.x||rb.x+rb.width<=o.x,'clear of '+id);}
  // (the hint line refreshes on its own beat, up to 100 ms after the button appears)
  await m.waitForFunction(()=>/点「回到赛道」/.test(document.querySelector('#hint').textContent),null,{timeout:3000});
  assert.equal(await m.locator('#recover-key').textContent(),'');
  await tapCDP(m.locator('#recover'));await m.locator('#recover').waitFor({state:'hidden',timeout:3000});
  assert.equal(await m.evaluate(()=>window.__race().resets),1);await focusFree('a tap on 回到赛道');
  await m.evaluate(()=>{window.__race().steerAssist=true;});
  // (#17) Pit stop on a phone: 进站换胎 opens the compound picker (on screen, big targets); a compound
  // asks for a stop at the end of the lap (the button says so), a tap on it again cancels.
  assert.equal(await m.locator('#pit').textContent(),'进站换胎');
  await tapCDP(m.locator('#pit'));await m.locator('#pit-pick').waitFor({state:'visible',timeout:5000});
  const pk=await m.locator('#pit-pick').boundingBox();assert.ok(pk.x>=0&&pk.x+pk.width<=320&&pk.y+pk.height<=568,'the picker on screen');
  for(const k of ['S','M','H']){const b=await m.locator(`#pit-pick button[data-c="${k}"]`).boundingBox();assert.ok(b.height>=38&&b.width>=40,k+' is a big target');}
  await tapCDP(m.locator('#pit-pick button[data-c="H"]'));
  await m.waitForFunction(()=>document.querySelector('#pit').textContent.includes('进站换硬'),null,{timeout:5000});
  assert.equal(await m.locator('#pit-pick').isHidden(),true);await focusFree('a tap on a compound');
  await tapCDP(m.locator('#pit'));
  await m.waitForFunction(()=>document.querySelector('#pit').textContent==='进站换胎'&&!window.__race().pit.want,null,{timeout:5000});
  // Asked for again, then the stop itself (from just before the commit point of lap 1): the car is
  // driven down the pit lane at the limiter, stands in its box for the tyre change and rejoins on softs.
  await tapCDP(m.locator('#pit'));await tapCDP(m.locator('#pit-pick button[data-c="S"]'));
  await m.evaluate(()=>{const g=window.__race(),t=g.track;Object.assign(g,{s:t.length-540,x:-2,v:50,yaw:0,lap:0});});
  await m.waitForFunction(()=>window.__race().pit.phase==='in',null,{timeout:30000});
  await m.waitForFunction(()=>document.querySelector('#pit').textContent==='维修区',null,{timeout:5000});
  await m.waitForFunction(()=>window.__race().pit.phase==='stop',null,{timeout:60000});
  await m.waitForFunction(()=>/^换软胎/.test(document.querySelector('#hint').textContent)&&document.querySelector('#track-state').textContent==='维修区',null,{timeout:5000});
  await m.waitForFunction(()=>{const g=window.__race();return g.stops===1&&!g.pit.phase;},null,{timeout:60000});
  assert.deepEqual(await m.evaluate(()=>{const g=window.__race();return [g.stints.at(-1),g.compound,g.off];}),['S','S',false]);
  await m.waitForFunction(()=>document.querySelector('#pit').textContent==='最后一圈'&&document.querySelector('#pit').disabled,null,{timeout:5000});
  // A lost WebGL context pauses the race behind a notice; once restored the renderer is rebuilt
  // and the race carries on (no "unsupported browser" screen).
  await m.evaluate(()=>{window.__lc=document.querySelector('#world').getContext('webgl2').getExtension('WEBGL_lose_context');window.__lc.loseContext();});
  await m.getByRole('heading',{name:'比赛暂停'}).waitFor({timeout:5000});
  assert.ok(await m.locator('#restoring').isVisible());assert.ok(await m.locator('#resume').isDisabled());assert.ok(await m.locator('#fatal').isHidden());
  await m.evaluate(()=>window.__lc.restoreContext());
  await m.locator('#restoring').waitFor({state:'hidden',timeout:15000});
  assert.ok(await m.locator('#fatal').isHidden());
  const clock=await m.locator('#time').innerText();
  await tapCDP(m.getByRole('button',{name:'继续比赛'}));
  await m.waitForFunction(t=>document.querySelector('#app').dataset.view==='race'&&document.querySelector('#time').textContent!==t,clock,{timeout:8000});
  assert.deepEqual(errors,[]);
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});

// The race-end paths and the renderer real GPUs run. On the light renderer with a virtual clock (laps
// in seconds): a time trial to the results twice (personal best and ghost saved, then replayed with the
// live delta and sector colours). Then ?q=mid, which compiles every non-LITE program (world, fences,
// trees, cars, racing line) and draws the stored ghost: under SwiftShader the default tier is low, so a
// broken non-LITE shader would otherwise go unnoticed. Last a two-lap race to the classification.
test('F1 results, personal bests and the ghost; the full renderer at mid quality', {timeout:600000}, async()=>{
 const server=await startServer(),url='http://127.0.0.1:'+server.address().port+'/f1/';
 const args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
 const {stamp}=await import('../public/f1/src/sim.js?v=10');
 let browser;
 try{
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args});
  const ctx=await browser.newContext({viewport:{width:640,height:400}});
  const errors=[],warnings=[];
  const watch=p=>{p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')warnings.push(m.text());});};
  const t=await ctx.newPage();watch(t);
  await t.addInitScript(()=>{
   const gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl2'?null:gc.call(this,k,...a);};
   // While __fast is set every frame is 50 ms later than the last, as fast as the page can go
   // (the clock never runs backwards, so the result screen's settle time still passes).
   const real=performance.now.bind(performance),raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window);let off=0;
   window.__fast=false;performance.now=()=>real()+off;
   window.requestAnimationFrame=cb=>window.__fast?-setTimeout(()=>{off+=50;cb(performance.now());},0):raf(cb);
   window.cancelAnimationFrame=id=>id<0?clearTimeout(-id):caf(id);
   if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();
   localStorage.setItem('chase-formula26-prefs-v1',JSON.stringify({track:2,car:0,mode:'trial',assist:true,steerAssist:true,laps:2,difficulty:'medium',grid:4}));
  });
  await t.goto(url);await startButton(t).waitFor({timeout:15000});
  assert.equal(await t.locator('html').getAttribute('data-renderer'),'lite');
  const fast=on=>t.evaluate(v=>{window.__fast=v;},on);
  const store=()=>t.evaluate(()=>Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])));
  const finish=async()=>{await t.locator('#result').waitFor({timeout:240000});await fast(false);return t.locator('#finish-time').innerText();};
  const settled=()=>t.waitForFunction(()=>document.activeElement.id==='again',null,{timeout:5000});
  const bestK='chase-formula26-best-v2:Shanghai:trial:0:bs',ghostK='chase-formula26-ghost-v1:Shanghai:trial:0:bs';
  // Run 1: a clean flying lap is a personal best and becomes the ghost.
  await fast(true);await startButton(t).click();
  const lap1=await finish(),s1=await store();
  assert.equal(await t.locator('#result-label').innerText(),'PERSONAL BEST · 新纪录');
  const best1=Number(s1[bestK]);assert.ok(best1>80&&best1<110,'a Shanghai lap, '+best1);assert.equal(stamp(best1),lap1);
  assert.match(await t.locator('#result-summary').innerText(),/已保存为幽灵车/);
  const G=JSON.parse(s1[ghostK]);assert.equal(G.v,1);assert.equal(G.lap,best1);assert.equal(G.team,0,'the car it was driven in');
  const samples=atob(G.data).length/6;assert.ok(Math.abs(samples-(G.line+G.lap)/G.dt)<3,'a sample every 0.1 s from the green light: '+samples);
  const rows=await t.locator('#lap-table tbody tr').allInnerTexts();
  assert.equal(rows.length,2);assert.match(rows[0],new RegExp('飞驰圈\\s+'+lap1.replace('.','\\.')));
  const split=rows[1].match(/分段\s+([\d.]+) \/ ([\d.]+) \/ ([\d.]+)/).slice(1).map(Number);
  assert.ok(Math.abs(split[0]+split[1]+split[2]-best1)<.02,'sectors add up to the lap');
  // Run 2 (再跑一次): the ghost from run 1 is raced, with the delta to it and sector colours.
  await settled();await fast(true);await t.locator('#again').click();
  await t.waitForFunction(()=>/^[+−±]\d+\.\d\d$/.test(document.querySelector('#delta').textContent),null,{timeout:60000,polling:20});
  await t.waitForFunction(()=>[...document.querySelector('#sectors').children].slice(0,2).every(e=>/^(fast|slow)$/.test(e.className)),null,{timeout:240000,polling:20});
  // (settled here, before another page takes the focus: the result screen moves it to 再跑一次)
  const lap2=await finish();await settled();const s2=await store(),faster=await t.locator('#result-label').innerText()==='PERSONAL BEST · 新纪录';
  assert.match(await t.locator('#result-summary').innerText(),faster?/已保存为幽灵车/:/幽灵车单圈 /);
  assert.ok(faster?Number(s2[bestK])<best1:Number(s2[bestK])===best1,'the best lap is kept');assert.equal(stamp(Number(s2[bestK])),faster?lap2:lap1);
  // Mid quality, the tier phones start on: the full renderer, the stored ghost and the racing line.
  const m=await ctx.newPage();watch(m);
  await m.goto(url+'?q=mid');await startButton(m).waitFor({timeout:30000});
  assert.deepEqual(await m.evaluate(()=>[document.documentElement.dataset.renderer,document.documentElement.dataset.quality]),['full','mid']);
  await m.locator('#mode').selectOption('trial');
  assert.match(await m.locator('#best-note').innerText(),/有幽灵车/);
  if(!await m.locator('#line').isChecked())await m.locator('#line').check();
  await startButton(m).click();
  await m.waitForFunction(()=>/^[+−±]\d+\.\d\d$/.test(document.querySelector('#delta').textContent),null,{timeout:90000});
  assert.equal(await m.locator('html').getAttribute('data-renderer'),'full');
  await m.close();
  assert.deepEqual(errors,[]);assert.deepEqual(warnings.filter(w=>/FORMULA 26/.test(w)),[],'no renderer fallback');
  // A two-lap race: launch after the lights, then the classification by race time. (The results
  // settled above; back on this page, its button takes the click.)
  await t.bringToFront();await t.locator('#garage-back').click();await startButton(t).waitFor();
  await t.locator('#mode').selectOption('race');
  await fast(true);await startButton(t).click();
  await t.waitForFunction(()=>document.querySelector('#lights').classList.contains('out'),null,{timeout:60000,polling:10});
  await t.keyboard.press('ArrowUp');
  const total=await finish(),s3=await store();
  // The rivals still out are run to the flag in slices; the board fills in, then the place is final.
  await t.waitForFunction(()=>document.querySelector('#class-note').hidden&&/^第 [1-8] 名 · 冲线/.test(document.querySelector('#result-title').textContent),null,{timeout:10000});
  const board=await t.locator('#classification li').allInnerTexts();
  assert.ok(board.every(r=>/^\d\s+[A-Z]{3}\s.+\d:\d\d\.\d{3}\s+(\d:\d\d\.\d{3}|\+\d+\.\d{3}|\+\d 圈)$/.test(r.replace(/\s+/g,' ').trim())),'place, code, driver, best lap, gap: '+board.join(' | '));
  assert.match(await t.locator('#result-summary').innerText(),/起步反应 \d\.\d\d 秒/);
  const race=await t.locator('#lap-table tbody tr').allInnerTexts();assert.equal(race.length,2);
  assert.equal(await t.locator('#lap-table tbody tr.fast').count(),1);
  assert.equal(await t.locator('#classification li').count(),8);assert.equal(await t.locator('#classification li.me').count(),1);
  assert.equal(stamp(Number(s3['chase-formula26-best-v2:Shanghai:race2-medium:0:bs'])),total);
  await t.close();
  assert.deepEqual(errors,[]);
  assert.deepEqual(warnings.filter(w=>/FORMULA 26/.test(w)),[],'no renderer fallback');
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});
