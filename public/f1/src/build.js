// Circuit scenery off the main thread. A module worker (this same file) turns a circuit's centre-line
// CSV into the renderer's chunk meshes (modelTrack + buildCircuit: 0.1-0.4 s on a desktop, a few
// times that on a phone) and hands the typed arrays back without copying, so picking a track never
// freezes the garage: the main thread only uploads the buffers. Without module workers (or if the
// worker fails) buildAsync resolves null and view.setTrack builds on the main thread as before.
import {TRACKS,readCSV,modelTrack} from './sim.js?v=1';
import {buildCircuit} from './circuit.js?v=4';
import {forestAtlas} from './trees.js?v=1';

// Triangles of see-through materials (debris fence, forest-edge impostors) go last in the index
// buffer and are drawn with their own shader, so the discard it needs never slows down the solid
// surfaces. Before them: solid surfaces, foliage (low and mid tiers leave distant trees out), then
// the chunk's small props (from index `detail` on in the circuit's buffer), drawn only up close.
export function splitCutout(v,i,detail=i.length){
 const n=i.length,out=new Uint32Array(n),kind=t=>{const k=v[i[t]*17+9];return k===16||k===27?3:t>=detail?2:k===17?1:0;};
 const at=[0,0,0,0];for(let t=0;t<n;t+=3)at[kind(t)]+=3;
 const solid=at[0],leaf=solid+at[1],near=leaf+at[2],put=[0,solid,leaf,near];
 for(let t=0;t<n;t+=3){const o=put[kind(t)];out[o]=i[t];out[o+1]=i[t+1];out[o+2]=i[t+2];put[kind(t)]+=3;}
 return {i:out,solid,leaf,detail:near};
}
// The renderer's form of a built circuit: each chunk's indices split as above (16-bit where the
// vertices allow), plus the list of buffers a worker can transfer.
export function prepare(built){
 const transfer=[],small=v=>v.length/17<65536;
 const chunks=built.chunks.map(c=>{
  const sp=splitCutout(c.v,c.i,c.detail),i=small(c.v)?Uint16Array.from(sp.i):sp.i;transfer.push(c.v.buffer,i.buffer);
  return {v:c.v,i,solid:sp.solid,leaf:sp.leaf,detail:sp.detail,x:c.x,y:c.y,z:c.z,r:c.r,trees:c.trees||[0,0]};
 });
 const g=built.ground,ground={v:g.v,i:small(g.v)?Uint16Array.from(g.i):Uint32Array.from(g.i)};transfer.push(ground.v.buffer,ground.i.buffer);
 if(built.trees)transfer.push(built.trees.inst.buffer);
 return {chunks,ground,trees:built.trees,gantry:built.gantry,transfer:[...new Set(transfer)]};
}

if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 const models=new Map();   // track models, kept like the main thread's (a revisit only builds)
 let forestSent=false;     // the painted forest edge (trees.js) goes to the renderer once
 self.onmessage=({data:{id,text,track}})=>{
  try{
   const meta=TRACKS[track],model=models.get(track)||modelTrack(readCSV(text),meta);models.set(track,model);
   const b=prepare(buildCircuit(model,meta)),{transfer}=b;delete b.transfer;
   // (its pixels move; the worker keeps the canopy heights, copied, for later circuits)
   if(!forestSent){const F=forestAtlas();b.forest=F;transfer.push(F.data.buffer);forestSent=true;}
   postMessage({id,built:b},transfer);
  }
  catch(e){postMessage({id,error:String(e)});}
 };
}

// Main thread: one worker, started on first use. A newer request drops a build still running (its
// promise resolves null; the caller has moved on), so quick taps over the tracks never queue up.
let worker=null,broken=typeof Worker!=='function',next=0;
const waiting=new Map();
function settle(id,value){const w=waiting.get(id);if(!w)return;waiting.delete(id);clearTimeout(w.timer);w.resolve(value);}
function fail(){broken=true;worker?.terminate();worker=null;for(const id of [...waiting.keys()])settle(id,null);}
export function buildAsync(text,track){
 if(broken)return Promise.resolve(null);
 if(waiting.size){worker?.terminate();worker=null;for(const id of [...waiting.keys()])settle(id,null);}
 return new Promise(resolve=>{
  try{
   if(!worker){
    worker=new Worker(new URL(import.meta.url),{type:'module'});
    worker.onmessage=({data})=>settle(data.id,data.error?null:data.built);
    worker.onerror=worker.onmessageerror=e=>{e?.preventDefault?.();fail();};
   }
   const id=++next;
   // (a worker that never answers falls back to the main thread too)
   waiting.set(id,{resolve,timer:setTimeout(fail,15000)});
   worker.postMessage({id,text,track});
  }catch{fail();resolve(null);}
 });
}
