// A big garage in play: finding a car, a car that does not arrive, and a view of the road from every one of them.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import * as nodeModule from 'node:module';
import {site,withoutLinks,withoutPages,withoutNotes} from '../scripts/site.mjs';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=56';
import {makeGarageCatalog,matchesCatalog} from '../public/f1/src/garage.js?v=56';
import {roadDecals} from '../public/f1/src/roadpaint.js?v=54';
import {carsReady,loadCars} from '../public/f1/src/roadload.js?v=42';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const byKey=k=>ROAD_TEAMS.find(t=>t.road.key===k);

test('a car whose file does not arrive is asked for again under another address, and drives once it is here',{skip:!nodeModule.registerHooks&&'needs module.registerHooks'},async()=>{
 // Chrome keeps the failure of a module address for the life of the page, as this loader does.
 const asked=[],dead=new Set();let down=true;
 const hook=nodeModule.registerHooks({load(url,context,next){
  if(!/\/road13d\.js/.test(url))return next(url,context);
  asked.push(url);if(down||dead.has(url)){dead.add(url);throw new TypeError('Failed to fetch dynamically imported module');}
  return next(url,context);
 }});
 try{
  const car=byKey('k917');assert.equal(carsReady([car]),false);
  await assert.rejects(loadCars([car]));assert.equal(carsReady([car]),false);assert.equal(asked.length,2,'one more try at once');
  down=false;await loadCars([car]);assert.ok(carsReady([car]));
  assert.equal(new Set(asked).size,3,'never the same address twice');
 }finally{hook.deregister();}
});

test('the artwork of the RLC cars comes with the first of them, not with the page',async()=>{
 const el={getContext:()=>new Proxy({},{get:(o,k)=>k in o?o[k]:()=>({addColorStop(){}}),set:(o,k,v)=>{o[k]=v;return true;}})},was=globalThis.document;
 globalThis.document={createElement:()=>el};
 try{await loadCars([byKey('brookwood')]);assert.equal(roadDecals('brookwood'),el);}finally{globalThis.document=was;}
 const files=site();assert.ok(!files.get('f1/index.html').includes('roadart26.js'));
});

test('the published car lists leave the evidence links to the sources page',()=>{
 const files=site();
 assert.equal(withoutLinks(`a:['x','https://a.b/c'],b:"http://d/e",c:'https'`),`a:['x',''],b:"",c:'https'`);
 assert.equal(withoutPages(`{src:at('a','b','c')},{src:U+'d/e.html',k:1},car('f/g.html',2)`),`{src:''},{src:'',k:1},car('',2)`);
 assert.equal(withoutNotes(`a=1; // kept\n // gone\n// Copyright kept\nb='//';\n`),`a=1; // kept\n// Copyright kept\nb='//';\n`);
 for(const f of readdirSync(new URL('../public/f1/src/',import.meta.url)))if(/^(garage-data|road100-[\w-]+-data)\.js$/.test(f)){
  const out=files.get('f1/src/'+f);assert.doesNotMatch(out,/(["'])https?:\/\/(?:(?!\1)[^`\n])*\1/,f);
  assert.equal(out.match(/\bkey\b/g)?.length,readFileSync(new URL('../public/f1/src/'+f,import.meta.url),'utf8').match(/\bkey\b/g)?.length,f);
 }
 assert.match(files.get('f1/src/roadid-19a-data.js'),/https:\/\//,'the iD hardware checks for its photo');
});

test('search: Chinese and English names find the same cars, and GTR, GT-R, rx7 or 保时捷911 all work',()=>{
 const {entries}=makeGarageCatalog(ROAD_TEAMS),hits=q=>entries.filter(e=>matchesCatalog(e.text,q)).map(e=>e.t.road.key);
 for(const [a,b] of [['野马','mustang'],['丰田','toyota'],['保时捷','porsche'],['科迈罗','camaro'],['天际线','skyline'],['迈凯轮','mclaren'],['GTR','gt-r'],['F-40','f40'],['ＧＴ５００','gt500']]){
  assert.ok(hits(a).length,a);assert.deepEqual(hits(a),hits(b),a+' / '+b);
 }
 assert.ok(hits('r34').includes('r34'));assert.ok(hits('gtr').includes('r34'));assert.ok(hits('rx7').includes('fd'));assert.ok(hits('300sl').includes('sl300'));
 assert.ok(hits('保时捷911').includes('targa'));assert.ok(hits('本田nsx').includes('nsx'));assert.equal(hits('没有这台车').length,0);
 assert.ok(hits('gtr').length<40,'letters of neighbouring words do not make a match');
});

test('onboard cameras: whatever stands on the bonnet, the road ahead shows over it',async()=>{
 const {clearView,roadEye,roadGeometry,buildRoadCar}=await import('../public/f1/src/roadmodels.js?v=61');
 const keys=['f40','r34','duster','pinto','rodger','icet','id-fxb21','id-fxb03','100-57349','100-53543-prostreet','bugopen','willys','kawabug','hiway'],teams=keys.map(byKey);await loadCars(teams);
 // the steepest thing in the middle of the picture, in degrees above the camera's level
 const worst=(m,p)=>{let w=-90;for(let k=0;k<m.i.length;k+=3){const c=[0,1,2].map(j=>[0,1,2].reduce((s,n)=>s+m.v[m.i[k+n]*STRIDE+j]/3,0)),d=p[2]-c[2];if(d>.1&&Math.abs(c[0])<.2)w=Math.max(w,Math.atan2(c[1]-p[1],d)*180/Math.PI);}return w;};
 let blocked=0;
 for(const t of teams){
  const G=roadGeometry(t.road),e=roadEye(t.road),m=buildRoadCar(t.road,1);
  for(const p of [[e[0],e[1]+.1,e[2]],[0,G.H+.12,G.z0+G.S.cabin.b+.05]]){
   const q=clearView(t.road,p);if(q!==p)blocked++;
   assert.ok(q[1]>=p[1]&&q[1]<p[1]+.8,t.road.key+' '+(q[1]-p[1]));assert.ok(worst(m,q)<-2.9,t.road.key+' '+worst(m,q));
  }
 }
 assert.ok(blocked>=10);const f40=byKey('f40').road,p=roadEye(f40);assert.equal(clearView(f40,p),p,'a clear view stays where it was');
});

test('chase camera: further back and higher behind a lorry, unchanged behind a car',async()=>{
 const {chaseCamera}=await import('../public/f1/src/view.js?v=71'),{TRACKS,TEAMS,readCSV,modelTrack,makeRace,pose}=await import('../public/f1/src/sim.js?v=10');
 const track=modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+TRACKS[0].id+'.csv',import.meta.url),'utf8')),TRACKS[0]);makeRace(track,TEAMS[0],{});
 const eye=(team,asp)=>{const g={team,s:300,x:0,v:0},q=pose(track,300,0),c=chaseCamera({init:false},track,g,q,q.tx,q.tz,0,asp);return [Math.hypot(c.eye[0]-q.x,c.eye[2]-q.z),c.eye[1]-q.y];};
 for(const asp of [390/844,844/390,16/9]){
  assert.deepEqual(eye(byKey('f40'),asp),eye(TEAMS[0],asp));
  for(const k of ['hiway','coe38','motorhome','bigf1']){
   const d=byKey(k).road.dims,[back,up]=eye(byKey(k),asp);
   assert.ok(back>d.length/2+2.5,k+' '+back);assert.ok(Math.atan2(up-d.height,back)>.08,k+': the road shows over the roof at '+asp);
  }
 }
});
