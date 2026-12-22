// The published site (scripts/site.mjs): every module and style has one URL with a hash of its content.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {site} from '../scripts/site.mjs';
import {homepage} from '../scripts/home.mjs';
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
 // (analytics.js is a plain deferred script, not a module.)
 assert.deepEqual([...early,'main.js','analytics.js'].sort(),modules.sort(),'the page lists every module once');
});

test('the source keeps one ?v= per file too (Node and the browser load a module once per URL)',()=>{
 const seen=new Map(),dir='public/f1/src/';
 for(const f of readdirSync(new URL(dir,root)))for(const [,,spec,v] of readFileSync(new URL(dir+f,root),'utf8').matchAll(LOCAL)){
  assert.ok(v,f+' imports '+spec+' without ?v=');assert.equal(seen.get(spec)??v,v,spec+' is imported under two versions');seen.set(spec,v);
 }
});

test('the homepage is the F1 page under the site title',()=>{
 const html=files.get('index.html');
 assert.match(html,/<title>橘宝快逃 CHASE<\/title>/);
 assert.equal(html,homepage(files.get('f1/index.html')));
});

test('headers: hashed files are kept for good, pages are always checked, the security policy is on all',()=>{
 const h=headerRules();
 for(const p of ['/f1/src/main.js','/js/chase.js','/x/night.js','/f1/paddock.css'])assert.equal(h(p)['cache-control'],'public, max-age=31536000, immutable',p);
 for(const p of ['/','/chase/','/x/','/f1/','/f1/index.html']){assert.ok(!/immutable|max-age=[1-9]|,/.test(h(p)['cache-control']||''),p);assert.match(h(p)['content-security-policy'],/default-src 'self'/);}
});
