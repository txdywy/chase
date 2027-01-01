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
import {BUILD_INFO_PATH,gitRevision,makeBuildInfo} from './deployment-info.mjs';
import {HUNDRED_CARS} from '../public/f1/src/road100-registry.js?v=1';
import {CONV_CARS,ROAD_CARS} from '../public/f1/src/garage-data.js?v=1';

const root=join(dirname(fileURLToPath(import.meta.url)),'..'),pub=join(root,'public');
const APPS=['f1/','x/'];
const list=(dir)=>readdirSync(join(pub,dir),{withFileTypes:true}).flatMap(e=>e.isDirectory()?list(dir+e.name+'/'):[dir+e.name]);
// from './sim.js?v=8', import('./road26.js?v=2'), href="/f1/gp.css?v=2", src="/f1/src/main.js?v=21"
const REF=/(\bfrom\s*|\bimport\(|\b(?:href|src)=)(["'])((?:\.\/|\/)[\w./-]+\.(?:js|css))\?v=[\w]+\2/g;

// {path (relative to public/) -> text} of every file that differs from public/, and index.html.
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Generate a stable, static source anchor for each physical edition; no runtime network or JS.
// The exact edition key (not the SKU, which can identify an entire multi-car set) is the anchor.
import {ELITE_CARS} from '../public/f1/src/roadelite-data.js?v=1';
function eliteSources(){return '<h2 id="elite">Hot Wheels Elite 64 实物资料</h2><ul>'+ELITE_CARS.map(c=>'<li id="'+escapeHtml(c.key)+'">'+escapeHtml(c.name)+' · '+escapeHtml(c.physicalSku)+' · '+escapeHtml(String(c.eliteReleaseYear))+' · '+escapeHtml(c.physicalEdition)+'：'+c.sources.map(([label,url])=>'<a href="'+escapeHtml(url)+'">'+escapeHtml(label)+'</a>').join(' · ')+'</li>').join('')+'</ul>';}
function hundredSources(){
 const rows=HUNDRED_CARS.map(c=>{
  const links=c.sources.map(([label,url])=>{
   if(!['https:','http:'].includes(new URL(url).protocol))throw new Error('Invalid collector source '+c.key);
   return '<a href="'+escapeHtml(url)+'">'+escapeHtml(label)+'</a>';
  });
  if(!links.length)throw new Error('No collector evidence '+c.key);
  return '<li id="'+escapeHtml(c.key)+'">'+escapeHtml(c.name)+' · '+escapeHtml(c.hundredReleaseYear)+' · '+escapeHtml(c.physicalSku)+' · '+escapeHtml(c.physicalEdition)+'：'+links.join(' · ')+'</li>';
 });
 return '<h2 id="hundred">Hot Wheels 100% 实物版次与建模资料</h2><p>按独立实体版次收录；同一套装款号可对应多辆小车。原版配色和可开件以实物资料为依据；尺寸、动力、操控和其他可选饰面是游戏估算或虚拟设计，并非实际玩具规格。</p><ul>'+rows.join('\n')+'</ul>';
}
// The convention cars have an anchor each as well; those that the garage had before this series keep the garage's list.
function conventionSources(){
 return '<h2 id="convention">风火轮收藏家大会与全美年会展会车</h2><p>车型、涂装、轮毂和车窗按实物照片绘制；商标和赞助商图案换成了原创图形和普通字体，照片没拍到的一面是推测；动力和操控是游戏估算。</p><ul>'+CONV_CARS.map(c=>'<li id="'+escapeHtml(c.key)+'">'+escapeHtml(c.name)+' · '+escapeHtml(c.conv.label)+' · '+escapeHtml(c.sku||'未公布编号')+'：'+c.sources.map(([label,url])=>'<a href="'+escapeHtml(url)+'">'+escapeHtml(label)+'</a>').join(' · ')+'</li>').join('')+'</ul>';
}
// Links to the evidence behind each car belong to the sources page (above, and f1/sources.html); the game
// itself never opens them, so its copy of the car lists goes out with every quoted address emptied. That is
// a sixteenth less to fetch before the garage opens. (The iD cars keep theirs: roadid-tools.js asks for them.)
function designerSources(){return '<h2 id="designer">Hot Wheels Designer 联名实体资料</h2><ul>'+ROAD_CARS.filter(c=>c.series==='Designer 联名').map(c=>'<li id="'+escapeHtml(c.key)+'">'+escapeHtml(c.name)+' · '+escapeHtml(c.physicalSku)+' · '+escapeHtml(String(c.designerReleaseYear))+'：'+c.sources.map(([label,url])=>'<a href="'+escapeHtml(url)+'">'+escapeHtml(label)+'</a>').join(' · ')+'</li>').join('')+'</ul>';}
import {VINTAGE_CARS} from '../public/f1/src/roadvintage-data.js?v=1';
function vintageSources(){return '<h2 id="vintage">Hot Wheels Vintage 经典红线实体资料</h2><ul>'+VINTAGE_CARS.map(c=>'<li id="'+escapeHtml(c.key)+'">'+escapeHtml(c.name)+' · '+escapeHtml(c.physicalSku)+' · '+escapeHtml(String(c.vintageReleaseYear))+'：'+c.sources.map(([label,url])=>'<a href="'+escapeHtml(url)+'">'+escapeHtml(label)+'</a>').join(' · ')+'</li>').join('')+'</ul>';}
import {EMPLOYEE_CARS} from '../public/f1/src/roademployee-data.js?v=1';
function employeeSources(){return '<h2 id="employee">Hot Wheels 员工限定实体资料</h2><ul>'+EMPLOYEE_CARS.map(c=>'<li id="'+escapeHtml(c.key)+'">'+escapeHtml(c.name)+' · '+escapeHtml(c.physicalSku||c.employeeCode||"未公布编号")+' · '+escapeHtml(String(c.employeeReleaseYear))+'：'+c.sources.map(([label,url])=>'<a href="'+escapeHtml(url)+'">'+escapeHtml(label)+'</a>').join(' · ')+'</li>').join('')+'</ul>';}
const LISTS=/\/(garage-data|road(100|nft|conv|elite|designer|vintage|employee)-[\w-]*data)\.js$/;
export const withoutLinks=text=>text.replace(/(["'])https?:\/\/(?:(?!\1)[^`\\\n])*\1/g,'$1$1');
// (the convention cars put their addresses together from the casting, the number and the colour: those parts go too)
export const withoutPages=text=>text.replace(/\bsrc:(?:at\((?:'[^'\n]*'|"[^"\n]*"|,)*\)|(?:[A-Z]+|at)\+(["'])(?:(?!\1)[^\n])*\1)(?=[,}])/g,"src:''").replace(/(["'])[\w./%-]+\.html\1/g,'$1$1');
// Lines that hold nothing but a note are for whoever reads the source: they stay in the repository (an eighth less to fetch before the garage opens).
export const withoutNotes=text=>text.replace(/^[ \t]*\/\/(?!.*(?:licen[cs]e|copyright)).*\n/gim,'');
export function site(){
 const text=new Map(),done=new Map(),open=new Set();
 for(const f of APPS.flatMap(list))if(/\.(js|css|html)$/.test(f))text.set(f,readFileSync(join(pub,f),'utf8'));
 for(const [f,t] of text)if(LISTS.test(f))text.set(f,/roadconv-data/.test(f)?withoutPages(withoutLinks(t)):withoutLinks(t));
 for(const [f,t] of text)if(f.endsWith('.js'))text.set(f,withoutNotes(t));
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
 const sourcePage='f1/sources.html',marker='<!-- HUNDRED_SOURCES -->';
 if(files.get(sourcePage).split(marker).length!==2)throw new Error('Expected one 100% sources marker');
 files.set(sourcePage,files.get(sourcePage).replace(marker,hundredSources()+conventionSources()+eliteSources()+designerSources()+vintageSources()+employeeSources()));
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
 // Identity is a generated deployment asset, not part of the cache-stamped site() input.
 writeFileSync(join(dist,BUILD_INFO_PATH),JSON.stringify(makeBuildInfo(files,gitRevision(root)))+'\n');
 console.log('dist/: '+files.size+' files stamped');
}
