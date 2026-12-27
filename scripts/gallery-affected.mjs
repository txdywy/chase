// Which road cars can look different from an earlier checkout? The gallery draws every car on a software
// renderer, about a minute and a half each, so the continuous build draws only those cars, and all of them
// as soon as anything they share has changed.
// A car is its own entry, finishes, artwork and mesh file with whatever only mesh files import. Everything
// else under public/f1 (the renderer, shaders, pages, shared bodies and helpers) is shared. The ?v= stamps
// that follow from any edit do not count as a change.
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

const plain=s=>s.replace(/\?v=\d+/g,''),hash=s=>createHash('sha1').update(s).digest('hex');
const IMPORT=/(?:from\s*|import\s*|import\()'\.\/([\w.-]+\.js)(?:\?v=\d+)?'/g,LATER=/import\('\.\/([\w.-]+\.js)/g;

// Splits a module that lists cars into the lines of each car and the lines that belong to none.
export function carLines(text,keys){
 const own=new Map(),rest=[],add=(k,s)=>own.set(k,(own.get(k)||'')+s+'\n');let key=null,entry=null;
 for(const line of plain(text).split('\n')){
  if(entry){entry.push(line);if(/^ ?\}/.test(line)){const s=entry.join('\n'),k=s.match(/\bkey:'([\w-]+)'/)?.[1];if(keys.has(k))add(k,s);else rest.push(s);entry=null;}continue;}
  if(/^( |const \w+=)\{\s*(\/\/.*)?$/.test(line)){entry=[line];key=null;continue;}
  const k=line.match(/^ '?([\w-]+)'?:/)?.[1];
  if(k&&keys.has(k))key=k;else if(/^( ?\S|$)/.test(line)&&!/^ ([\]})(]|\.\.\.\[)/.test(line))key=null; // (" (" and " ...[" carry on a list of artwork)
  if(key)add(key,line);
  // (the one-line tables are compared as data, comments between the cars not at all)
  else if(!/^export const (PAINT26|RELEASED)=|^\s*\/\/|^\s*$|\(\)=>import\('/.test(line))rest.push(line);
 }
 if(entry)rest.push(entry.join('\n'));
 // A function at the top level that nothing but cars calls belongs to those cars.
 for(let again=true;again;){
  again=false;
  for(let i=0;i<rest.length;i++){
   const name=rest[i].match(/^const (\w+)=(?:\([^()]*(?:\([^()]*\)[^()]*)*\)|\w+)=>/)?.[1];if(!name)continue;
   let n=i+1;while(n<rest.length&&/^[ })\]]/.test(rest[n]))n++;
   const block=rest.slice(i,n).join('\n'),used=new RegExp('\\b'+name+'\\b');
   if(!single(block)||[...rest.slice(0,i),...rest.slice(n)].some(l=>used.test(l)))continue;
   const users=[...own].filter(([,s])=>used.test(s)).map(([k])=>k);if(!users.length)continue;
   for(const k of users)add(k,block);
   rest.splice(i,n-i);again=true;break;
  }
 }
 return {own,rest:rest.join('\n')};
}
// (one declaration only: no comma outside the brackets)
const single=s=>{let depth=0;for(const c of s){if('([{'.includes(c))depth++;else if(')]}'.includes(c))depth--;else if(c===','&&!depth)return false;}return depth===0;};

export async function snapshot(root){
 const src=join(root,'public/f1/src'),read=f=>readFileSync(join(src,f),'utf8'),load=f=>import(pathToFileURL(join(src,f)).href);
 const files=readdirSync(src).filter(f=>f.endsWith('.js')),text=new Map(files.map(f=>[f,read(f)]));
 const {ROAD_TEAMS}=await load('roadcar.js'),{ROAD_PAINT}=await load('roadpaint.js'),{RELEASED={}}=await load('garage-data.js');
 const keys=new Set(ROAD_TEAMS.map(t=>t.road.key)),year=new Map(Object.entries(RELEASED).flatMap(([y,list])=>list.map(k=>[k,y])));
 // The mesh file of each car, and what the page itself loads.
 const pack=new Map(),lazy=new Set();
 for(const s of text.values())for(const [,f] of s.matchAll(LATER))if(!lazy.has(f)&&/export (const pack\b|\{[^}]*\bpack\b)/.test(text.get(f)||'')){lazy.add(f);for(const k of Object.keys((await load(f)).pack.shapes))if(keys.has(k))pack.set(k,f);}
 const imports=new Map(files.map(f=>[f,[...text.get(f).matchAll(IMPORT)].map(m=>m[1]).filter(g=>text.has(g))]));
 const reach=(starts,skip)=>{const seen=new Set(),todo=[...starts];while(todo.length){const f=todo.pop();if(seen.has(f)||skip?.has(f))continue;seen.add(f);todo.push(...imports.get(f)||[]);}return seen;};
 const page=reach(['main.js'],lazy);
 // Lists of cars: their lines go to the cars they name; a file of one collection goes to its own cars.
 const own=new Map([...keys].map(k=>[k,''])),shared=[];
 for(const f of [...page].sort()){
  if(/-data\.js$/.test(f)&&f!=='garage-data.js'){
   const module=await load(f);
   // These two established modules export named edition tables. Their
   // paint and artwork exports are keyed strictly by the same collection.
   // Verify that every record/paint/art key belongs to the known roster;
   // otherwise retain conservative all-gallery coverage.
   const prefix={'roadvintage-data.js':'VINTAGE','roademployee-data.js':'EMPLOYEE'}[f];
   const cars=prefix?module[prefix+'_CARS']:module.CARS;
   const editions=new Set(Array.isArray(cars)?cars.map(c=>c?.key):[]);
   const scoped=prefix&&Array.isArray(cars)&&cars.length>0&&editions.size===cars.length&&[...editions].every(k=>own.has(k))
       &&Object.keys(module).every(k=>[prefix+'_CARS',prefix+'_PAINT',prefix+'_ART','CARS'].includes(k))
       &&[prefix+'_PAINT',prefix+'_ART'].every(k=>!module[k]||Object.keys(module[k]).every(key=>editions.has(key)));
   if(prefix?scoped:Array.isArray(cars)&&cars.length){for(const c of cars)if(own.has(c.key))own.set(c.key,own.get(c.key)+plain(text.get(f)));continue;}
  }
  if(/-registry\.js$/.test(f)){shared.push([f,plain(text.get(f)).split('\n').filter(l=>!/-data\.js'|import\('\.\/|^\s*\/\/|^$/.test(l)).join('\n').replace(/\b[CPAF]\d+[a-z]?\b,?/g,'')]);continue;}
  if(['garage-data.js','roadload.js','roadpaint.js','roadpaint26.js','roadart26.js'].includes(f)){const c=carLines(text.get(f),keys);for(const [k,s] of c.own)own.set(k,own.get(k)+s);shared.push([f,c.rest]);continue;}
  // (the shader names some cars by the number of their paint: those lines belong to them, the rest is shared)
  if(f==='roadfinish.js'){
   const bare=l=>plain(l).replace(/(\|\|)?uRoad==\d+/g,'');const lines=text.get(f).split('\n');
   // (a line that is one condition on such numbers has no part in any other car)
   const theirs=(l,i)=>/^\s*if\((uRoad==\d+(\|\|uRoad==\d+)*|\(uRoad==\d+(\|\|uRoad==\d+)*\))(&&[^|]*)?\)[^|]*$/.test(l.replace(/\/\/.*/,''))&&!/^\s*else\b/.test(lines[i+1]||'')&&single(l.replace(/\/\/.*/,'').replace(/,/g,''));
   shared.push([f,lines.filter((l,i)=>!theirs(l,i)).map(bare).join('\n')]);
   for(const l of text.get(f).split('\n'))for(const n of new Set([...l.matchAll(/uRoad==(\d+)/g)].map(m=>+m[1])))for(const k of keys)if(ROAD_PAINT[k].id===n)own.set(k,own.get(k)+bare(l));
   continue;
  }
  shared.push([f,plain(text.get(f))]);
 }
 // Everything else the page can load: pages, styles, pictures, circuits. (The list of sources is only text.)
 const walk=(dir,at)=>{for(const e of readdirSync(join(root,at),{withFileTypes:true})){const p=at+'/'+e.name;if(e.isDirectory()){if(p!=='public/f1/src')walk(dir,p);}else if(p!=='public/f1/sources.html')shared.push([p,/\.(html|css|js|json|csv|svg|webmanifest)$/.test(p)?plain(readFileSync(join(root,p),'utf8')):hash(readFileSync(join(root,p)))]);}};
 walk(root,'public/f1');
 for(const f of ['package-lock.json','scripts/serve.mjs'])if(existsSync(join(root,f)))shared.push([f,readFileSync(join(root,f),'utf8')]);
 const code=new Map();
 const meshes=f=>{if(!code.has(f))code.set(f,hash([...reach([f],page)].sort().map(g=>g+plain(text.get(g))).join('\n')));return code.get(f);};
 const json=v=>JSON.stringify(v,(k,x)=>typeof x==='function'?String(x):x);
 const cars=new Map(ROAD_TEAMS.map(t=>{const k=t.road.key,f=pack.get(k);return [k,{id:t.id,print:hash([json(t),json(ROAD_PAINT[k]),year.get(k)||'',own.get(k),f?meshes(f):''].join('\0'))}];}));
 // The test that takes the pictures, without its table of each car's best side.
 const test=['tests/f1-gallery.test.mjs','tests/f1-shots.mjs'].map(f=>existsSync(join(root,f))?plain(readFileSync(join(root,f),'utf8')).replace(/\b\d+:'(front|side|rear|top)',?/g,''):'').join('\n');
 return {cars,test:hash(test),shared:new Map(shared.map(([f,s])=>[f,hash(s)]))};
}

// {all: which shared files changed, ids: the cars to draw when none did}. A new way of taking the pictures
// is tried on a sample from the whole list.
const SAMPLE=18;
export function affected(before,after){
 const all=[...new Set([...before.shared.keys(),...after.shared.keys()])].filter(f=>before.shared.get(f)!==after.shared.get(f));
 const ids=[...after.cars].filter(([k,c])=>before.cars.get(k)?.print!==c.print).map(([,c])=>c.id);
 if(before.test!==after.test){const list=[...after.cars.values()],step=Math.max(1,list.length/SAMPLE);for(let i=0;i<Math.min(SAMPLE,list.length);i++){const {id}=list[Math.floor(i*step)];if(!ids.includes(id))ids.push(id);}}
 return {all,ids};
}
