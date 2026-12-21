import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

// Cache busters for /f1/: no build step, so browsers cache every module by its exact URL (?v=N).
// One file must have one URL everywhere (else it loads twice as two module instances), and every
// file that changed since the live origin/main must carry a ?v= above the one visitors have cached.
const root=new URL('../',import.meta.url),dir='public/f1/';
const files=[...readdirSync(new URL(dir,root)).filter(f=>/\.(html|css)$/.test(f)).map(f=>dir+f),
 ...readdirSync(new URL(dir+'src/',root)).filter(f=>f.endsWith('.js')).map(f=>dir+'src/'+f)];
const RE=/(?:from\s*|import\s*\(\s*|href=|src=)(["'])([^"'\s]+?\.(?:js|css))(?:\?v=(\d+))?\1/g;
const resolve=(from,spec)=>spec.startsWith('/')?'public'+spec:new URL(spec,new URL(from,root)).pathname.slice(new URL(root).pathname.length);
const uses={};
for(const f of files)for(const m of readFileSync(new URL(f,root),'utf8').matchAll(RE)){
 if(/^https?:/.test(m[2]))continue;
 const t=resolve(f,m[2]);if(!t.startsWith(dir))continue;
 (uses[t]??=[]).push({f,spec:m[2]+(m[3]?'?v='+m[3]:''),v:m[3]?+m[3]:0});
}
// ?v= of each file on origin/main when this branch was merged (what visitors' caches hold).
const MAIN={'paddock.css':8,'gp.css':2,'credits.css':1,'src/main.js':14,'src/sim.js':7,'src/crash.js':2,'src/view.js':11,
 'src/view-lite.js':7,'src/garage.js':2,'src/liveries.js':2,'src/outlines.js':1,'src/audio.js':3,
 'src/music.js':2,'src/gp-ui.js':3,'src/racecontrol.js':3,'src/roadcar.js':2,'src/garage-data.js':2,
 'src/roadmodels.js':2,'src/car.js':6,'src/mesh.js':4,'src/circuit.js':5,'src/shaders.js':7,'src/crashfx.js':2,
 'src/build.js':2,'src/input.js':2,'src/layout.js':2,'src/overlay.js':2,'src/signage.js':2,'src/trees.js':2};
// Byte-identical to origin/main, so they keep main's URL.
const SAME=new Set(['credits.css','gp.css','src/car.js','src/crash.js','src/layout.js','src/liveries.js','src/mesh.js','src/music.js','src/outlines.js','src/trees.js']);

test('f1 cache busters: every importer of a module uses the identical versioned specifier',()=>{
 assert.ok(Object.keys(uses).length>20);
 for(const [t,u] of Object.entries(uses)){
  for(const x of u)assert.ok(x.v>0,x.f+' imports '+t+' without ?v=');
  assert.equal(new Set(u.map(x=>x.spec)).size,1,t+' is imported as '+[...new Set(u.map(x=>x.f+' -> '+x.spec))].join(', '));
 }
 for(const f of files)if(f.endsWith('.js')&&!f.endsWith('/main.js'))assert.ok(uses[f],f+' is never imported');
});

test('f1 cache busters: files changed since origin/main carry a newer ?v= than main',()=>{
 for(const [t,u] of Object.entries(uses)){
  const k=t.slice(dir.length),v=u[0].v;
  if(SAME.has(k))assert.equal(v,MAIN[k],k+' is unchanged and keeps main\'s ?v=');
  else assert.ok(v>(MAIN[k]??0),k+' ?v='+v+' must exceed origin/main ?v='+MAIN[k]);
 }
 // Where git and origin/main are at hand, check the unchanged list really is unchanged.
 let git=null;try{git=f=>execFileSync('git',['show','origin/main:'+dir+f],{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']});git('index.html');}catch{git=null;}
 if(git)for(const k of SAME)assert.equal(git(k),readFileSync(new URL(dir+k,root),'utf8'),k+' differs from origin/main: bump its ?v=');
});

test('the site homepage serves the same F1 game, with the original site title',async()=>{
 const {homepage}=await import('../scripts/home.mjs');
 const game=readFileSync(new URL('public/f1/index.html',root),'utf8');
 const html=homepage(game);
 assert.match(html,/<title>橘宝快逃 CHASE<\/title>/);
 assert.equal(html.replace(/<title>.*?<\/title>/,''),game.replace(/<title>.*?<\/title>/,''));
});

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
