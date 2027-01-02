// The 名车车库 in pictures: every road car in the garage and in the studio, in its finishes.
import test from 'node:test';
import assert from 'node:assert/strict';
import {startServer} from '../scripts/serve.mjs';
import {open,shot} from './f1-shots.mjs';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=61';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=59';

// GALLERY=2/10: the second of ten parts of the car list, so that the continuous build can draw them side by side.
const selection=process.env.GALLERY||'1/1',mobile=selection.startsWith('mobile:'),hundred=selection.startsWith('hundred:');
// GALLERY=ids:100,105: only these cars.
const picked=selection.startsWith('ids:')?selection.slice(4).split(','):null;
const [part,parts]=picked?[1,2]:selection.replace(/^(?:mobile|hundred):/,'').split('/').map(Number);
const all=ROAD_TEAMS.filter(t=>hundred?t.road.series==='100% 限定':parts===1||t.road.series!=='100% 限定');
const ids=picked?picked.filter(id=>ROAD_TEAMS.some(t=>String(t.id)===id)):mobile?[]:all.map(t=>String(t.id)).filter((_,i)=>i%parts===part-1);

if(picked)assert.deepEqual(ids,picked,'every car asked for is in the garage');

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
  for(const id of ids){
   const road=ROAD_TEAMS.find(t=>String(t.id)===id).road;
   await d.locator('#team').selectOption(id);
   await d.waitForFunction(()=>document.querySelector('#team-meta').getAttribute('aria-busy')!=='true');
   await d.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
   await shot(d,'f1-road-'+id+'-garage');
   await d.getByRole('button',{name:'看涂装'}).click();
   await d.getByRole('dialog').getByRole('button',{name:'侧面',exact:true}).click();await d.waitForTimeout(250);
   await shot(d,'f1-road-'+id+'-side');
   if(['100% 限定','Elite 64 限定','Designer 联名','Vintage 经典红线','员工限定'].includes(road.series)){
    for(const [angle,label] of [['front','车头'],['rear','尾翼'],['top','俯视']]){
     await d.getByRole('dialog').getByRole('button',{name:label,exact:true}).click();
     await d.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
     await shot(d,'f1-road-'+id+'-stock-'+angle);
     if(id==='6071'&&angle==='front'){
      const png=await d.screenshot(),extent=await d.evaluate(async data=>{
       const im=new Image();im.src='data:image/png;base64,'+data;await im.decode();
       const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const cx=c.getContext('2d');cx.drawImage(im,0,0);const px=cx.getImageData(0,0,c.width,c.height).data;
       let lo=c.width,hi=-1,n=0;for(let y=Math.floor(c.height*.13);y<Math.floor(c.height*.80);y++)for(let x=0;x<c.width;x++){
        const k=4*(y*c.width+x),r=px[k],g=px[k+1],b=px[k+2];if(r>45&&r>g*1.35&&r>b*1.25){lo=Math.min(lo,x);hi=Math.max(hi,x);n++;}
       }return{lo,hi,n,w:c.width};
      },png.toString('base64'));
      assert.ok(extent.n>1500&&extent.lo>=12&&extent.hi<=extent.w-13,'Fire Chief red casting has clear front margins '+JSON.stringify(extent));
     }
    }
   }
   assert.equal(await d.locator('#road-stock').getAttribute('aria-pressed'),'true');
   if(road.key==='veneno-nft'){
    assert.equal(await d.locator('#road-stock').innerText(),'NFT 电镀紫');
    assert.match(await d.locator('#team option:checked').evaluate(el=>el.parentElement.label),/NFT/);
   }
   // (a convention car has only the finish it was made in, so there is nothing to press)
   const one=road.series==='展会限定';
   if(!one){
    await d.locator('#road-club').click();
    assert.equal(await d.locator('#road-club').getAttribute('aria-pressed'),'true');
    await shot(d,'f1-road-'+id+'-club');
   }
   assert.equal(await d.locator('#road-hood').isVisible(),!!road.open);
   if(road.open&&id!=='104'){
    // New collector physical-release evidence must capture the original paint
    // on the moving part, not a substitute simulated finish.
    if(['100% 限定','Elite 64 限定','Designer 联名','Vintage 经典红线','员工限定'].includes(road.series)){
     await d.locator('#road-stock').click();
     assert.equal(await d.locator('#road-stock').getAttribute('aria-pressed'),'true');
    }
    // The other RLC cars open too, each seen from its own side.
    const button=d.locator('#road-hood'),shut=await button.innerText(),view={105:'rear',173:'rear',174:'rear',106:'front',112:'front',114:'rear',115:'front',116:'front',118:'rear',122:'front',123:'front',129:'rear',131:'front',132:'rear',137:'front',138:'front',139:'front',141:'front',143:'front',144:'front',145:'front',146:'front',147:'front',148:'front',149:'front',152:'rear',160:'front',161:'front',162:'front',164:'rear',165:'rear',166:'rear',177:'front',178:'front',179:'front',181:'front',182:'side',183:'side',184:'side',185:'front',186:'side',187:'side',188:'side',189:'rear',190:'side',191:'side',192:'side',193:'side',194:'side',195:'side',196:'side',197:'side',198:'side',199:'side',200:'rear',201:'rear',202:'side',203:'side',204:'rear',205:'side',206:'side',207:'front',208:'side',209:'rear',210:'side',211:'front',212:'side',213:'side',214:'side',215:'front',216:'side',217:'front',218:'front',219:'side',220:'rear',221:'side',222:'side',223:'front',224:'front',225:'front',226:'side',227:'side',228:'front',229:'front',230:'front',231:'rear',232:'front',233:'front',234:'side',235:'side',236:'side',237:'front',238:'front',239:'side',240:'rear',241:'rear',242:'front',243:'rear',244:'rear',245:'front',246:'front',247:'front',248:'side',249:'rear',250:'side',251:'side',252:'front',253:'front',254:'front',255:'front',256:'front',257:'front',258:'side',259:'rear',260:'front',261:'side',262:'side',263:'side',264:'rear',265:'side',266:'side',267:'rear',268:'side',269:'side',270:'side',271:'side',272:'side',273:'side',274:'side',275:'side',276:'side',277:'side',278:'front',279:'front',280:'side',281:'front',282:'front',283:'front',284:'front',285:'front',286:'front',287:'front',288:'side',289:'front',290:'front',291:'front',292:'front',293:'front',294:'front',295:'front',296:'front',297:'rear',298:'rear',299:'front',300:'front',301:'front',302:'front',303:'rear',304:'front',305:'rear',306:'side',307:'side',308:'side',309:'front',310:'side',311:'side',312:'side',313:'side',314:'side',315:'front',316:'front',318:'front',319:'front',320:'front',321:'rear',322:'front',323:'front',324:'front',326:'front',327:'front',328:'front',329:'front',330:'front',331:'front',332:'front',333:'front',334:'front',335:'side',336:'rear',337:'front',338:'front',339:'front',340:'front',341:'front',342:'side',343:'front',344:'rear',345:'front',346:'rear',347:'front',348:'front',349:'front',350:'front',351:'rear',352:'side',353:'rear',354:'rear',355:'front',356:'front',357:'front',358:'front',359:'side',360:'rear',361:'side',362:'front',363:'front',364:'front',365:'front',366:'front',367:'front',368:'rear',369:'front',370:'front',371:'front',372:'front',373:'front',374:'side',375:'side',376:'front',377:'front',378:'front',379:'side',380:'front',381:'front',382:'rear',383:'rear',384:'side',385:'front',386:'front',387:'front',388:'front',389:'front',390:'front',391:'rear',392:'rear',395:'front'}[id]||(['100% 限定','Elite 64 限定','Designer 联名','Vintage 经典红线','员工限定'].includes(road.series)||one?({1:'front',2:'side',3:'rear',4:'top'}[road.open.view]||'side'):'side');
    await button.click();
    assert.equal(await button.getAttribute('aria-expanded'),'true');assert.notEqual(await button.innerText(),shut);
    assert.equal(await d.locator('#'+view+'-livery').getAttribute('aria-pressed'),'true');
    await d.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    await shot(d,'f1-road-'+id+'-open');
    await button.click();
    assert.equal(await button.innerText(),shut);
   }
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
   // Preserve the four-finishes contract for existing cars (three on the GT500).
   // Physical NFT releases can have three or four: verify their declared buttons,
   // names and selection rather than require a nonexistent fourth simulation.
   const finishes=ROAD_PAINT[road.key].finishes;
   if(road.physicalSku==='HWR92'){
    // Both real front configurations keep the same selected physical model.
    // Geometry differs within the same cache key namespace and restores correctly.
    await d.locator('#road-stock').click();await d.locator('#side-livery').click();
    await d.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    const clip={x:160,y:145,width:960,height:400},stock=await d.screenshot({clip});
    await d.locator('#road-art').click();await d.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    const variant=await d.screenshot({clip});assert.notDeepEqual(variant,stock,'actual alternate front/roof/wheels are rendered');
    assert.equal(await d.locator('#team').inputValue(),id);await shot(d,'f1-road-'+id+'-physical-r34');
    await d.locator('#road-stock').click();await d.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    const again=await d.screenshot({clip});assert.notDeepEqual(again,variant,'stock mesh restored');assert.equal(await d.locator('#team').inputValue(),id);
   }
   if(one)assert.match(await d.locator('#team option:checked').evaluate(el=>el.parentElement.label),/风火轮 展会/);
   if(road.series==='100% 限定')assert.match(await d.locator('#team option:checked').evaluate(el=>el.parentElement.label),/风火轮 100%/);
   if(road.series==='Elite 64 限定')assert.match(await d.locator('#team option:checked').evaluate(el=>el.parentElement.label),/Elite 64/);
   if(road.series==='Designer 联名')assert.match(await d.locator('#team option:checked').evaluate(el=>el.parentElement.label),/Designer 联名/);
   if(road.series==='Vintage 经典红线')assert.match(await d.locator('#team option:checked').evaluate(el=>el.parentElement.label),/Vintage 经典红线/);
   if(road.key.startsWith('id-'))assert.match(await d.locator('#team option:checked').evaluate(el=>el.parentElement.label),/风火轮 id/);
   if(road.key.startsWith('nft-')||road.key.startsWith('id-')||['100% 限定','Elite 64 限定','Designer 联名','Vintage 经典红线','员工限定'].includes(road.series))assert.ok(finishes.length===3||finishes.length===4,road.key+' finish count');
   else if(one)assert.equal(finishes.length,1);
   else assert.equal(finishes.length,id==='104'?3:4,road.key+' legacy finish count');
   const finishButtons=['road-stock','road-club','road-alt','road-art'];
   for(const [n,button] of finishButtons.entries()){
    const loc=d.locator('#'+button);
    assert.equal(await loc.isVisible(),!one&&n<finishes.length,road.key+' '+button+' visibility');
    if(!one&&n<finishes.length)assert.equal(await loc.innerText(),finishes[n].name,road.key+' '+button+' label');
   }
   const last=d.locator('#'+finishButtons[finishes.length-1]);
   if(!one)await last.click();
   assert.equal(await last.getAttribute('aria-pressed'),'true',road.key+' last finish selected');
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
  assert.deepEqual(errors,[]);
  // Long original Sky Show accessories must fit narrow phone screens as
  // well as the wide gallery. Detached ramp is visibly independent.
  const sky=ids.filter(id=>['6073','6074','6081'].includes(id));
  if(sky.length){
   for(const [width,height] of [[390,844],[320,568]]){
    const mc=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1});
    try{
     const p=await mc.newPage(),errs=[];p.on('pageerror',e=>errs.push(String(e)));
     await p.emulateMedia({reducedMotion:'reduce'});await p.goto(url+'?q=high');
     await p.getByRole('button',{name:'发车',exact:true}).waitFor({timeout:20000});
     for(const id of sky){
      await p.locator('#team').selectOption(id);await p.waitForFunction(()=>document.querySelector('#team-meta').getAttribute('aria-busy')!=='true');
      await p.getByRole('button',{name:'看涂装'}).click();
      const dialog=p.getByRole('dialog');await dialog.getByRole('button',{name:'俯视',exact:true}).click();
      await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
      const layout=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,box:document.querySelector('#livery-dialog').getBoundingClientRect().toJSON()}));
      assert.ok(layout.overflow<=1&&layout.box.x>=-1&&layout.box.right<=width+1, 'narrow Sky Show layout fits');
      await shot(p,'f1-road-'+id+'-mobile-'+width+'-top');
      if(id==='6074'||id==='6081'){await p.locator('#road-hood').click();assert.equal(await p.locator('#road-hood').getAttribute('aria-expanded'),'true');await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));await shot(p,'f1-road-'+id+'-mobile-'+width+'-detached');
       const png=await p.screenshot();
       const visible=await p.evaluate(async ({data,id})=>{const im=new Image();im.src='data:image/png;base64,'+data;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const ctx=c.getContext('2d');ctx.drawImage(im,0,0);const rgba=ctx.getImageData(0,0,c.width,c.height).data;let n=0,lo=c.width,hi=0;for(let y=132;y<c.height-146;y++)for(let x=0;x<c.width;x++){const i=(y*c.width+x)*4,r=rgba[i],g=rgba[i+1],b=rgba[i+2];if(id==='6081'?g>75&&g>r*1.22&&g>b*1.18:r>110&&g>55&&r>g*1.20&&g>b*1.12){n++;lo=Math.min(lo,x);hi=Math.max(hi,x);}}return{n,lo,hi,w:c.width};},{data:png.toString('base64'),id});
       assert.ok(visible.n>=500&&visible.lo>=3&&visible.hi<=visible.w-4,'physical car/accessory is fully inside the phone frame '+JSON.stringify(visible));
      }
      await dialog.getByRole('button',{name:'返回车库'}).click();
     }
     assert.deepEqual(errs,[]);
    }finally{await mc.close();}
   }
  }
  if(!mobile&&parts>1)return; // CI mobile cases have their own shards
  if(!mobile||part===1){
  // Set an actual non-default finish before reloading in the isolated mobile shard.
  await d.locator('#team').selectOption('100');await d.locator('#inspect-livery').click();
  await d.locator('#road-art').click();await d.getByRole('dialog').getByRole('button',{name:'返回车库'}).click();
  await d.reload();
  await d.locator('#team').selectOption('100');
  await d.locator('#inspect-livery').click();
  assert.equal(await d.locator('#road-art').getAttribute('aria-pressed'),'true','the finish is remembered');
  await d.locator('#road-stock').click();
  assert.equal(await d.locator('#road-art').getAttribute('aria-pressed'),'false');
  await d.getByRole('dialog').getByRole('button',{name:'返回车库'}).click();
  }
  // On a phone all the finishes stay on one line inside the screen, the button that opens the car over them.
  const mobileCases=[['110',320,568],['110',390,844],['110',568,320],['110',740,360],['112',320,568],['112',568,320],['102',390,844],['104',390,844],['100',320,568],['104',320,568],['100',568,320],['104',568,320],['900',390,844],['900',568,320],['1199',320,568],['1199',568,320],['1223',390,844],['1223',568,320],['1311',320,568],['1328',568,320],['1437',390,844],['1507',568,320],['2000',320,568],['2005',568,320],['2052',390,844],['2055',740,360],['2202',320,568],['2204',568,320],['2600',390,844],['2605',568,320],['6052',320,568],['6052',390,844],['6053',320,568],['6053',390,844],['6054',320,568],['6054',390,844],['6055',320,568],['6055',390,844]];
  for(const [id,width,height] of mobileCases.filter((_,i)=>!mobile||i%parts===part-1)){
   await d.setViewportSize({width,height});
   await d.locator('#team').selectOption(id);
   await d.waitForFunction(()=>document.querySelector('#team-meta').getAttribute('aria-busy')!=='true');
   // The settings sheet scrolls behind a pinned Start button. Move the real
   // control into the clear portion of the sheet, just as a user scrolls.
   await d.locator('#inspect-livery').evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest'}));
   await d.locator('#inspect-livery').click();
   const row=await d.locator('#road-finish').evaluate(el=>{
    const q=[...el.querySelectorAll('button')].filter(b=>!b.hidden&&b.id!=='road-hood').map(b=>b.getBoundingClientRect());
    return {left:Math.min(...q.map(r=>r.left)),right:Math.max(...q.map(r=>r.right)),lines:new Set(q.map(r=>Math.round(r.top))).size,height:Math.min(...q.map(r=>r.height))};
   });
   // (on its side the finishes sit left and the angles right of the same line)
   const angles=await d.locator('.livery-angles').boundingBox();
   if(width>height)assert.ok(row.right<=angles.x,id+' finishes clear of the angles: '+row.right+' '+angles.x);
   assert.ok(row.left>=0&&row.right<=width&&row.lines===1&&row.height>=40,id+' at '+width+': '+JSON.stringify(row));
   const mobileRoad=ROAD_TEAMS.find(t=>String(t.id)===id).road;
   if(mobileRoad.key.startsWith('id-')||mobileRoad.series==='100% 限定'){
    const options=ROAD_PAINT[mobileRoad.key].finishes;
    const selected=options.length-1,last=d.locator('#'+['road-stock','road-club','road-alt','road-art'][selected]);
    assert.equal(await last.getAttribute('aria-label'),options[selected].name,'compact control retains full accessible name');
    await last.click();assert.equal(await d.locator('#livery-finish-name').innerText(),options[selected].name,'selected finish name stays visible');
    assert.equal(await last.getAttribute('aria-pressed'),'true');
   }
   if(ROAD_TEAMS.find(t=>String(t.id)===id).road.open){
    const b=await d.locator('#road-hood').boundingBox(),f=await d.locator('#road-stock').boundingBox(),h=await d.locator('.livery-head').boundingBox();
    assert.ok(b.x>=0&&b.x+b.width<=width&&b.height>=40&&b.y+b.height<=f.y,id+' at '+width+': '+JSON.stringify([b,f,h]));
    await d.locator('#road-hood').click();
   }
   await d.waitForTimeout(250);
   await shot(d,'f1-road-'+id+'-phone'+width);
   await d.getByRole('dialog').getByRole('button',{name:'返回车库'}).click();
  }
  assert.deepEqual(errors,[]);
 }finally{
  await browser?.close();await new Promise(r=>server.close(r));
 }
});
