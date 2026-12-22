import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../',import.meta.url),dir='public/f1/';

test('F1 analytics loads once on production, never locally or without an ID',async()=>{
 const {runInNewContext}=await import('node:vm');
 const script=readFileSync(new URL(dir+'src/analytics.js',root),'utf8');
 const game=readFileSync(new URL(dir+'index.html',root),'utf8');
 assert.equal(game.match(/\/f1\/src\/analytics\.js\?v=/g)?.length,1);
 assert.match(game,/data-ga-id="(?:G-[A-Z0-9]+)?"/);
 const prod='https://chase.hackx64.eu.org',id='G-TEST123456';
 for(const [origin,gaId,enabled] of [[prod,id,true],[prod,'',false],[prod,'invalid',false],['http://localhost:8080',id,false]]){
  const tags=[],window={};
  const document={currentScript:{dataset:{gaId}},getElementById:key=>tags.find(t=>t.id===key),
   createElement:()=>({}),head:{appendChild:t=>tags.push(t)}};
  for(let n=0;n<2;n++)runInNewContext(script,{window,document,location:{origin}});
  assert.equal(tags.length,Number(enabled));
  if(!enabled){assert.equal(window.dataLayer,undefined);continue;}
  assert.equal(tags[0].src,'https://www.googletagmanager.com/gtag/js?id='+id);
  assert.ok(tags[0].async);
  assert.deepEqual(Array.from(window.dataLayer,a=>a[0]),['js','config']);
  assert.equal(window.dataLayer[1][1],id);
 }
});
