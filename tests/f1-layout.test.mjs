// FORMULA 26 on the screens people hold: a phone on its side, the smallest iPhone, a tablet. Served
// with the headers the live site sends (public/_headers), so a page its own security policy would
// block fails here. Nothing on the HUD may cover anything else or leave the screen.
import test from 'node:test';
import assert from 'node:assert/strict';
import {startServer} from '../scripts/serve.mjs';
import {open,shot} from './f1-shots.mjs';

const SCREENS=[['landscape',844,390],['small',320,568],['tablet',820,1180]];
const IPHONE='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const HUD=['.tower','.mini','.dash','#brake','#boost','#audio','#pause','#camera','.wordmark'];

for(const [name,width,height] of SCREENS)test('F1 on a '+name+' touch screen ('+width+'x'+height+'): garage, race and pause fit', {timeout:300000}, async()=>{
 const server=await startServer(0,'127.0.0.1',{headers:true}),url='http://127.0.0.1:'+server.address().port+'/';
 let browser;
 try{
  browser=await open();
  const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,isMobile:true,hasTouch:true,...(name==='small'?{userAgent:IPHONE}:{})}),p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await p.goto(url+'?q=low');
  const start=p.getByRole('button',{name:'发车',exact:true});await start.waitFor({timeout:20000});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no sideways scrolling');
  const box=await start.boundingBox();assert.ok(box.y>=0&&box.y+box.height<=height+1,'the start button is on screen: '+JSON.stringify(box));
  await shot(p,'f1-'+name+'-garage');
  if(name==='small'){ // 加到手机桌面, at the end of the garage: says how, and is not under the start button
   const b=p.locator('#install');await b.scrollIntoViewIfNeeded();await b.tap();
   await p.locator('#install-help').waitFor();assert.match(await p.locator('#install-help').textContent(),/添加到主屏幕/);
   const r=await p.locator('#install-help').boundingBox(),s=await start.boundingBox();
   assert.ok(r.x>=0&&r.x+r.width<=width&&(r.y+r.height<=s.y+1||r.y>=s.y+s.height-1),'the help can be read: '+JSON.stringify([r,s]));
   await shot(p,'f1-small-install');
  }
  await start.tap();
  await p.locator('#lights.out').waitFor({state:'attached',timeout:120000});
  await p.touchscreen.tap(width*.5,height*.55);
  await p.waitForFunction(()=>Number(document.querySelector('#speed').textContent)>60,null,{timeout:120000});
  const boxes=await p.evaluate(list=>list.map(s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();return {s,x:r.left,y:r.top,r:r.right,b:r.bottom,on:r.width>0&&getComputedStyle(e).visibility!=='hidden'};}),HUD);
  const live=boxes.filter(b=>b.on);assert.ok(live.length>=8,'the HUD is up');
  await shot(p,'f1-'+name+'-race');
  for(const a of live){
   assert.ok(a.x>=-1&&a.y>=-1&&a.r<=width+1&&a.b<=height+1,a.s+' is on screen');
   for(const b of live)if(a.s<b.s)assert.ok(Math.min(a.r,b.r)-Math.max(a.x,b.x)<=1||Math.min(a.b,b.b)-Math.max(a.y,b.y)<=1,a.s+' covers '+b.s);
  }
  await p.locator('#pause').tap();await p.getByRole('heading',{name:'比赛暂停'}).waitFor();
  await shot(p,'f1-'+name+'-pause');
  await p.locator('#back').scrollIntoViewIfNeeded();
  const back=await p.locator('#back').boundingBox();assert.ok(back.y>=0&&back.y+back.height<=height+1,'返回车库 can be reached');
  assert.deepEqual(errors,[]);
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
});
