// Turns public/ into the site visitors get. The game modules of /f1/ and /x/ are written by hand and
// need no build step; here each one's URL gets a hash of its content (?v=...), so browsers may keep
// them for good (public/_headers) and still pick up exactly the files that changed after a deploy.
// The F1 pages also list all their modules up front (modulepreload): a phone fetches them in one go
// instead of finding the next layer only after the last one has arrived. Modules behind import() wait
// until the game asks for them.
//   node scripts/site.mjs   write dist/ (Wrangler runs this before every preview and deploy)
// scripts/serve.mjs serves the same result straight from memory.
import {readFileSync,readdirSync,writeFileSync,mkdirSync,rmSync,cpSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join,dirname,posix} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=join(dirname(fileURLToPath(import.meta.url)),'..'),pub=join(root,'public');
const APPS=['f1/','x/'];
const list=(dir)=>readdirSync(join(pub,dir),{withFileTypes:true}).flatMap(e=>e.isDirectory()?list(dir+e.name+'/'):[dir+e.name]);
// from './sim.js?v=8', import('./road26.js?v=2'), href="/f1/gp.css?v=2", src="/f1/src/main.js?v=20"
const REF=/(\bfrom\s*|\bimport\(|\b(?:href|src)=)(["'])((?:\.\/|\/)[\w./-]+\.(?:js|css))\?v=[\w]+\2/g;

// {path (relative to public/) -> text} of every file that differs from public/, and index.html.
export function site(){
 const text=new Map(),done=new Map(),open=new Set();
 for(const f of APPS.flatMap(list))if(/\.(js|css|html)$/.test(f))text.set(f,readFileSync(join(pub,f),'utf8'));
 const target=(from,spec)=>spec.startsWith('/')?spec.slice(1):posix.join(posix.dirname(from),spec);
 const deps=new Map();
 function stamp(f){
  if(done.has(f))return done.get(f);
  if(open.has(f))throw new Error('Modules import each other in a circle: '+[...open,f].join(' > '));
  if(!text.has(f))throw new Error([...open].at(-1)+' refers to a missing file: '+f);
  open.add(f);const uses=[];
  const out=text.get(f).replace(REF,(m,lead,q,spec)=>{const t=target(f,spec);if(lead!=='import(')uses.push(t);return lead+q+spec+'?v='+stamp(t).hash+q;});
  open.delete(f);deps.set(f,uses);
  const r={out,hash:createHash('sha256').update(out).digest('hex').slice(0,10)};done.set(f,r);return r;
 }
 for(const f of text.keys())stamp(f);
 const files=new Map([...done].map(([f,r])=>[f,r.out]));
 // every module the F1 page will ask for, nearest first
 const main='f1/src/main.js',order=[...new Set((function walk(q){const next=[...new Set(q.flatMap(f=>deps.get(f)))];return next.length?[...next,...walk(next)]:[];})([main]))];
 const links=order.map(f=>'<link rel="modulepreload" href="/'+f+'?v='+done.get(f).hash+'">').join('\n');
 const page='f1/index.html',tag='<script type="module" src="/'+main;
 if(files.get(page).split(tag).length!==2)throw new Error('Expected one main module in '+page);
 files.set(page,files.get(page).replace(tag,links+'\n'+tag));
 files.set('index.html',files.get(page)); // (/ is the same page as /f1/)
 return files;
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
 const dist=join(root,'dist'),files=site();
 // (dist/.assetsignore is in the repository: Wrangler wants the folder to exist before it runs this)
 for(const f of readdirSync(dist))if(f!=='.assetsignore')rmSync(join(dist,f),{recursive:true});
 cpSync(pub,dist,{recursive:true});
 for(const [f,t] of files){mkdirSync(dirname(join(dist,f)),{recursive:true});writeFileSync(join(dist,f),t);}
 console.log('dist/: '+files.size+' files stamped');
}
