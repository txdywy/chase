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
const MAIN={'paddock.css':7,'gp.css':1,'credits.css':1,'src/main.js':13,'src/sim.js':6,'src/crash.js':1,'src/view.js':10,
 'src/view-lite.js':6,'src/garage.js':1,'src/liveries.js':1,'src/outlines.js':1,'src/audio.js':2,'src/music.js':1,
 'src/gp-ui.js':2,'src/racecontrol.js':2,'src/roadcar.js':1,'src/garage-data.js':1,'src/roadmodels.js':1,'src/car.js':5,
 'src/mesh.js':3,'src/circuit.js':4,'src/shaders.js':6,'src/crashfx.js':1};
// Byte-identical to origin/main, so they keep main's URL.
const SAME=new Set(['credits.css','src/outlines.js']);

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
