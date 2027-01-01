// The published site (scripts/site.mjs): every module and style has one URL with a hash of its content.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {site} from '../scripts/site.mjs';
import {galleryMatrix} from '../scripts/gallery-matrix.mjs';
import {affected,carLines,snapshot} from '../scripts/gallery-affected.mjs';
import {HUNDRED_CARS} from '../public/f1/src/road100-registry.js?v=9';
import {CONV_CARS} from '../public/f1/src/garage-data.js?v=58';
import {headerRules} from '../scripts/serve.mjs';

const root=new URL('../',import.meta.url),files=site();
const LOCAL=/(?:\bfrom\s*|\bimport\s*\(\s*|\b(?:href|src)=)(["'])((?:\.\/|\/(?:f1|x)\/)[^"'\s]+?\.(?:js|css))(\?v=\w+)?\1/g;
const path=(from,spec)=>new URL(spec,'http://x/'+from).pathname.slice(1);

test('every local module and style is asked for by its content hash, one URL each, and listed up front',()=>{
 const urls=new Map();
 for(const [f,text] of files)for(const [,,spec,v] of text.matchAll(LOCAL)){
  assert.match(v||'',/^\?v=[0-9a-f]{10}$/,f+' asks for '+spec+(v||''));
  const t=path(f,spec);assert.ok(files.has(t),f+' asks for a missing '+t);
  assert.equal(urls.get(t)??v,v,t+' has two URLs');urls.set(t,v);
 }
 const modules=readdirSync(new URL('public/f1/src/',root)).filter(f=>f.endsWith('.js'));
 for(const m of modules)assert.ok(urls.has('f1/src/'+m),m+' is never used');
 const page=files.get('f1/index.html'),early=[...page.matchAll(/<link rel="modulepreload" href="\/f1\/src\/([\w-]+\.js)\?v=/g)].map(m=>m[1]);
 // (analytics.js is a plain deferred script, not a module; the garage's later cars are fetched when chosen.)
 const loaderFiles=['roadload.js','roadnft-registry.js','roadid-registry.js','road100-registry.js','roadconv-registry.js'];
 const direct=[...new Set(loaderFiles.flatMap(f=>[...files.get('f1/src/'+f).matchAll(/import\(['"]\.\/([\w-]+\.js)\?v=/g)].map(m=>m[1])))];
 assert.ok(direct.length>=8);
 for(const m of direct)assert.ok(!early.includes(m),m+' mesh is incorrectly preloaded');
 // A lazy pack may have its own geometry toolbox; its static imports are
 // lazy too unless also required by early metadata. Compute the closure
 // rather than hard-code an ever-growing list of collector pack filenames.
 const late=new Set();
 function walk(m){if(early.includes(m)||late.has(m))return;assert.ok(modules.includes(m),m+' missing');late.add(m);
  for(const [,,spec] of files.get('f1/src/'+m).matchAll(LOCAL))if(spec.startsWith('./'))walk(spec.slice(2));
 }
 direct.forEach(walk);
 assert.deepEqual([...early,...late,'main.js','analytics.js'].sort(),modules.sort(),'the page lists every module once');
});

test('the source keeps one ?v= per file too (Node and the browser load a module once per URL)',()=>{
 const seen=new Map(),dir='public/f1/src/';
 for(const f of readdirSync(new URL(dir,root)))for(const [,,spec,v] of readFileSync(new URL(dir+f,root),'utf8').matchAll(LOCAL)){
  assert.ok(v,f+' imports '+spec+' without ?v=');assert.equal(seen.get(spec)??v,v,spec+' is imported under two versions');seen.set(spec,v);
 }
});

test('the homepage is the F1 page, under its own name',()=>{
 const html=files.get('index.html');
 assert.match(html,/<title>FORMULA 26 · 方程式赛车<\/title>/);
 assert.equal(html,files.get('f1/index.html'));
 assert.match(files.get('f1/index.html'),/apple-mobile-web-app-title" content="FORMULA 26"/);
 assert.match(readFileSync(new URL('public/chase/index.html',root),'utf8'),/<title>橘宝快逃 CHASE<\/title>/,'the runner keeps its own');
});

test('home-screen icons: every picture exists in the size it claims, on iPhone and Android',()=>{
 const png=f=>{const b=readFileSync(new URL('public'+f,root));assert.equal(b.toString('latin1',1,4),'PNG',f);return b.readUInt32BE(16)+'x'+b.readUInt32BE(20);};
 for(const [page,base,manifest,touch] of [['f1/index.html','/','/f1/app.webmanifest','/f1/icon-180.png'],['chase/index.html','/','/manifest.webmanifest','/icon-180.png']]){
  const html=readFileSync(new URL('public/'+page,root),'utf8'),href=rel=>new URL(new RegExp('rel="'+rel+'" href="([^"]+)"').exec(html)[1],'http://x'+base).pathname;
  assert.equal(href('manifest'),manifest);assert.equal(href('apple-touch-icon'),touch);assert.equal(png(touch),'180x180');
  const m=JSON.parse(readFileSync(new URL('public'+manifest,root),'utf8')),big=m.icons.filter(i=>i.type==='image/png');
  assert.ok(big.some(i=>i.sizes==='512x512'));assert.ok(m.icons.some(i=>/maskable/.test(i.purpose||'')));
  for(const i of big)assert.equal(png(new URL(i.src,'http://x'+manifest).pathname),i.sizes,i.src);
  const start=new URL(m.start_url,'http://x'+manifest).pathname;assert.equal(start,'/'+page.replace('index.html',''),'the icon opens its own game');
  assert.ok(start.startsWith(new URL(m.scope,'http://x'+manifest).pathname));
 }
});

test('加到桌面: the right way in for each browser, and nothing where it cannot work',async()=>{
 const {installWay,INSTALL_HELP}=await import('../public/f1/src/install.js?v=1');
 const iphone='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari/604.1',android='Mozilla/5.0 (Linux; Android 15) Chrome/140 Mobile';
 assert.equal(installWay({ua:iphone,touch:true}),'ios');
 assert.equal(installWay({ua:'Mozilla/5.0 (Macintosh) Safari',touch:true}),'ios','an iPad says it is a Mac');
 assert.equal(installWay({ua:iphone+' MicroMessenger/8.0',touch:true}),'inapp');
 assert.equal(installWay({ua:android,touch:true}),'android');
 assert.equal(installWay({ua:android,touch:true,prompt:{}}),'prompt');
 assert.equal(installWay({ua:'Mozilla/5.0 (Windows NT 10.0) Chrome',touch:false}),null);
 for(const ua of [iphone,android])assert.equal(installWay({ua,touch:true,prompt:{},standalone:true}),null,'already opened from the icon');
 for(const w of ['inapp','ios','android'])assert.ok(INSTALL_HELP[w].length>8);
});

test('headers: hashed files are kept for good, pages are always checked, the security policy is on all',()=>{
 const h=headerRules();
 for(const p of ['/f1/src/main.js','/js/chase.js','/x/night.js','/f1/paddock.css'])assert.equal(h(p)['cache-control'],'public, max-age=31536000, immutable',p);
 for(const p of ['/','/chase/','/x/','/f1/','/f1/index.html']){assert.ok(!/immutable|max-age=[1-9]|,/.test(h(p)['cache-control']||''),p);assert.match(h(p)['content-security-policy'],/default-src 'self'/);}
});

test('each convention car has an anchor on the sources page, and its own artwork stays out of the start',()=>{
 const html=files.get('f1/sources.html');
 for(const c of CONV_CARS){assert.equal(html.split('<li id="'+c.key+'">').length,2,c.key);assert.ok(html.includes('href="'+c.sources[0][1]+'"'),c.key);}
});
test('each 100% source anchor is unique and identifies the physical edition and linked evidence',()=>{
 const html=files.get('f1/sources.html');
 for(const c of HUNDRED_CARS){
  const anchor='<li id="'+c.key+'">';
  assert.equal(html.split(anchor).length,2,c.key);
  const row=html.split(anchor)[1].split('</li>')[0];
  assert.ok(row.includes(c.physicalSku)&&row.includes(String(c.hundredReleaseYear)),c.key);
  for(const [,url] of c.sources)assert.ok(row.includes('href="'+url.replaceAll('&','&amp;')+'"'),c.key+' '+url);
 }
});


test('dynamic collector browser matrix covers every physical ID exactly once',()=>{
 const cases=[0,24,49,1000,1250,1500];
 for(const n of cases){
  const physical=Array.from({length:n},(_,i)=>({id:2000+i,road:{series:'100% 限定'}}));
  const matrix=galleryMatrix([{id:1,road:{series:'legacy'}},...physical]).include;
  assert.deepEqual(matrix.slice(0,4).map(x=>x.suite),['chase','f1','screens','perf']);
  assert.deepEqual(matrix.slice(4,41).map(x=>x.part),Array.from({length:37},(_,i)=>(i+1)+'/37'));
  assert.deepEqual(matrix.slice(-2).map(x=>x.part),['mobile:1/2','mobile:2/2']);
  const shards=matrix.filter(x=>x.part.startsWith('hundred:')),expected=Math.min(200,Math.ceil(n/6));
  assert.equal(shards.length,expected);assert.ok(matrix.length<256);
  const visits=Array(n).fill(0);
  for(const shard of shards){
   const [part,total]=shard.part.slice(8).split('/').map(Number);
   assert.equal(total,expected);assert.ok(part>=1&&part<=total);
   for(let i=part-1;i<n;i+=total)visits[i]++;
  }
  assert.ok(visits.every(x=>x===1),'lost or repeated model at size '+n);
 }
 const t={id:2000,road:{series:'100% 限定'}};
 assert.throws(()=>galleryMatrix([t,t]),/Duplicate collector ID/);
});

test('the browser matrix draws the cars that differ, and every car when something they share does',async()=>{
 const teams=Array.from({length:13},(_,i)=>({id:100+i,road:{series:'legacy'}}));
 const parts=ids=>galleryMatrix(teams,ids).include.slice(4,-2).map(x=>x.part);
 assert.deepEqual(parts([]),[]);
 assert.deepEqual(parts(teams.map(t=>t.id)),['ids:100,101,102,103,104,105','ids:106,107,108,109,110,111','ids:112']);
 // The lines of a car go to that car, helpers and tables to all; a new stamp is no change.
 const text="const INK='#111';\nexport const ART={\n // notes\n one:[1].map(a=>()=>{\n  a();}),\n 'two-b':[2],\n};\nexport const CARS=[\n {\n  key:'one',year:1,\n },\n];",keys=new Set(['one','two-b']),lines=carLines(text,keys);
 assert.match(lines.own.get('one'),/a\(\);[\s\S]*year:1/);assert.match(lines.own.get('two-b'),/\[2\]/);
 assert.match(lines.rest,/INK/);assert.doesNotMatch(lines.rest,/year|a\(\)|\[2\]/);
 // A helper goes to the cars that call it unless something shared does too, and a list of artwork may go on at the margin.
 const more=carLines("const wave=(a,b)=>{\n draw(a,b);\n};\nconst both=x=>x;\nexport const Z=both(1);\nexport const ART={\n one:[()=>wave(1),\n ()=>both(2),\n (()=>3)],\n};",keys);
 assert.match(more.own.get('one'),/draw\(a,b\)[\s\S]*/);assert.match(more.own.get('one'),/=>3/);assert.doesNotMatch(more.rest,/draw|=>3/);assert.match(more.rest,/both=x/);
 // This checkout against itself, then with one car's mesh, one shared file and the test itself changed.
 const now=await snapshot(fileURLToPath(new URL('..',import.meta.url))),copy=()=>({cars:new Map([...now.cars].map(([k,c])=>[k,{...c}])),shared:new Map(now.shared),test:now.test});
 assert.ok(now.cars.size>400&&now.shared.has('view.js')&&now.shared.has('roadmodels.js')&&now.shared.has('public/f1/index.html'));
 assert.ok(!now.shared.has('road18.js'),'a mesh file belongs to its cars');
 // Named release tables are scoped only after complete edition/paint key
 // validation. The two independent collections must not redraw all cars.
 for(const f of ['roadvintage-data.js','roademployee-data.js'])assert.ok(!now.shared.has(f),f+' collection scoped');
 assert.ok(now.shared.has('roadnft-data.js')&&now.shared.has('roadconv-data.js'),'unclassified data remains conservative');
 assert.deepEqual(affected(copy(),now),{all:[],ids:[]});
 const car=copy();car.cars.get('goat64').print='';assert.deepEqual(affected(car,now),{all:[],ids:[now.cars.get('goat64').id]});
 const fresh=copy();fresh.cars.delete('goat64');assert.deepEqual(affected(fresh,now).ids,[now.cars.get('goat64').id]);
 const shared=copy();shared.shared.set('view.js','');assert.deepEqual(affected(shared,now).all,['view.js']);
 const taken=copy();taken.test='';assert.equal(affected(taken,now).ids.length,18);
});
