import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRACKS,TEAMS,clamp,readCSV,modelTrack,makeRace,step,finishRace,requestPit} from '../public/f1/src/sim.js?v=6';
import {ROAD_CARS,wheelRadius} from '../public/f1/src/garage-data.js?v=1';
import {ROAD_TEAMS,roadTeam,sprint,power} from '../public/f1/src/roadcar.js?v=1';
import {buildRoadCar,roadEye} from '../public/f1/src/roadmodels.js?v=1';
import {K} from '../public/f1/src/car.js?v=4';
import {STRIDE} from '../public/f1/src/mesh.js?v=3';
const monza=modelTrack(readCSV(readFileSync(new URL('../public/f1/data/'+TRACKS[0].id+'.csv',import.meta.url),'utf8')));

test('garage data: four real cars, each with a source and self-consistent figures',()=>{
 assert.deepEqual(ROAD_CARS.map(c=>c.key),['f40','quattro','22b','amg']);
 for(const c of ROAD_CARS){
  assert.ok(c.sources.length&&c.sources.every(([l,u])=>l&&/^https:\/\//.test(u)));
  assert.ok(Math.abs(c.ps*.7355-c.kw)<2,c.key+' PS and kW agree');
  assert.ok(c.dims.wheelbase<c.dims.length&&c.dims.trackF<c.dims.width&&c.dims.trackR<c.dims.width);
  const r=wheelRadius(c.tyres.rear,c.tyres.rimR);assert.ok(r>.29&&r<.36,c.key+' rear wheel radius '+r);
  assert.ok(roadTeam(c===ROAD_CARS[0]?100:ROAD_TEAMS.find(t=>t.road.key===c.key).id).road.key===c.key);
 }
 assert.equal(roadTeam(3),null,'F1 ids are not road cars');
});
test('road car physics reproduce the published 0–100 km/h and top speed',()=>{
 for(const t of ROAD_TEAMS){
  const ph=t.road.phys,r=t.road;
  assert.ok(Math.abs(sprint(ph)-r.zero100)<.06,r.key+' 0–100 '+sprint(ph));
  const car={v:0,gear:1,shift:0};
  for(let i=0;i<240*200;i++)car.v=Math.min(ph.vmax,car.v+power(ph,car,1/240)*(1/240));
  assert.ok(Math.abs(car.v*3.6-r.vmax)<3,r.key+' top speed '+car.v*3.6);
  assert.ok(car.gear===r.gears,'reaches top gear');
 }
});
function lap(team){
 const g=makeRace(monza,team,{mode:'trial'});g.count=0;const inp={steer:0,boost:true};
 while(!g.done&&g.t<400){inp.steer=clamp(-g.x*.42,-1,1);step(g,inp);}
 return g;
}
test('every road car laps Monza on its own power, slower than an F1 car, with the measured 0–100 close to official',()=>{
 const f1=lap(TEAMS[0]).t;
 for(const t of ROAD_TEAMS){
  const g=lap(t);
  assert.ok(g.done,t.road.key+' finished');
  assert.ok(g.t>f1*1.25&&g.t<f1*2.1,t.road.key+' lap '+g.t+' vs F1 '+f1);
  assert.ok(g.t100&&Math.abs(g.t100-t.road.zero100)<.6,t.road.key+' measured 0–100 '+g.t100);
  assert.ok(g.vtop*3.6>180&&g.vtop*3.6<=t.road.vmax+1);
  assert.equal(g.ers,0);assert.equal(g.rule,false);
 }
});
test('guests replace the slowest F1 cars, race to the flag and are classified; a road car cannot pit',()=>{
 const me=TEAMS[2],guests=[ROAD_TEAMS[0],ROAD_TEAMS[3]];
 const g=makeRace(monza,me,{mode:'race',guests});
 assert.equal(g.players.length,7);
 const teams=g.players.map(a=>a.team);
 assert.ok(guests.every(x=>teams.includes(x)));
 assert.equal(teams.filter(x=>x.road).length,2);
 assert.deepEqual(teams.filter(x=>!x.road),TEAMS.filter(x=>x.id!==me.id).slice(0,5));
 g.count=0;const inp={steer:0,boost:true};
 // The test driver goes round a slower car instead of into it: a hard hit can now put a rival
 // out of the race (crash.js).
 while(!g.done&&g.t<900){
  const r=g.players.find(a=>!a.hidden&&!a.done&&!a.out&&a.s-g.s>-3&&a.s-g.s<30&&Math.abs(a.x-g.x)<3);
  const aim=r?r.x+(r.x>0?-3.4:3.4):0;
  inp.steer=clamp((aim-g.x)*.42,-1,1);inp.brake=!!r&&r.s-g.s>0&&r.s-g.s<9&&Math.abs(r.x-g.x)<2.2&&r.v<g.v;step(g,inp);
 }
 assert.ok(g.done);
 const rows=finishRace(g);
 assert.equal(rows.length,8);
 for(const r of rows)assert.ok(Number.isFinite(r.total));
 const road=rows.filter(r=>r.team.road);
 assert.ok(road.every(r=>r.place>rows.find(x=>x.player).place),'F1 player ahead of the road cars');
 const p=makeRace(monza,ROAD_TEAMS[1],{mode:'race',guests:[ROAD_TEAMS[1]]});
 assert.ok(p.players.every(a=>!a.team.road),'own car is not added twice');
 p.count=0;p.s=monza.length-60;p.v=30;
 assert.equal(requestPit(p),false);
 assert.equal(makeRace(monza,me,{mode:'race',guests:ROAD_TEAMS.concat(ROAD_TEAMS)}).players.length,7);
});
function box(v,skip){
 const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
 for(let k=0;k<v.length;k+=STRIDE){if(skip&&skip(v,k))continue;for(let a=0;a<3;a++){lo[a]=Math.min(lo[a],v[k+a]);hi[a]=Math.max(hi[a],v[k+a]);}}
 return [lo,hi];
}
test('road car meshes: valid, real length/width/height/wheelbase, symmetric, wheels flagged, three detail levels',()=>{
 // Built from the team's road spec, exactly as the renderer does (it must keep its colours).
 for(const c of ROAD_TEAMS.map(t=>t.road)){
  for(const k of ['paint','trim','wheel'])assert.match(c[k],/^#[0-9a-f]{6}$/,c.key+' '+k);
  const m=[1,0,-1].map(d=>buildRoadCar(c,d));
  for(const {v,i} of m){
   assert.equal(v.length%STRIDE,0);assert.equal(i.length%3,0);
   const n=v.length/STRIDE;for(const x of i)assert.ok(x<n);for(const x of v)assert.ok(Number.isFinite(x));
   for(let k=0;k<n;k++){const o=k*STRIDE+3;assert.ok(Math.abs(Math.hypot(v[o],v[o+1],v[o+2])-1)<1e-3,'unit normals');}
  }
  assert.ok(m[0].i.length>m[1].i.length*1.5&&m[1].i.length>m[2].i.length,'detail levels get lighter');
  assert.ok(m[0].i.length/3<12000,'cheaper than the F1 car');
  const [lo,hi]=box(m[0].v);
  assert.ok(Math.abs(hi[0]+lo[0])<.01,c.key+' symmetric');
  assert.ok(Math.abs((hi[2]-lo[2])-c.dims.length)<.06,c.key+' length '+(hi[2]-lo[2]));
  assert.ok(lo[1]>=-.001&&Math.abs(hi[1]-c.dims.height)<.08,c.key+' height '+hi[1]);
  // Width without the mirrors: the far model has none.
  const [flo,fhi]=box(m[2].v);assert.ok(Math.abs((fhi[0]-flo[0])-c.dims.width)<.08,c.key+' width '+(fhi[0]-flo[0]));
  let f=0,r=0,fz=0,rz=0;
  for(let k=0;k<m[0].v.length;k+=STRIDE){if(m[0].v[k+16]===2){f++;fz+=m[0].v[k+2];}if(m[0].v[k+16]===1){r++;rz+=m[0].v[k+2];}}
  assert.ok(f>200&&r>200,c.key+' wheels');
  assert.ok(Math.abs((rz/r-fz/f)-c.dims.wheelbase)<.03,c.key+' wheelbase '+(rz/r-fz/f));
  const kinds=new Set();for(let k=9;k<m[0].v.length;k+=STRIDE)kinds.add(m[0].v[k]);
  for(const k of [K.COLOR,K.GLASS,K.RUBBER,K.METAL,K.LIGHT])assert.ok(kinds.has(k),c.key+' material '+k);
  assert.ok(![K.PAINT,K.ACCENT,K.POD,K.REAR,K.FRONT,K.COVER].some(k=>kinds.has(k)),'no F1 livery materials');
  const eye=roadEye(c);assert.ok(eye[1]>.8&&eye[1]<c.dims.height+.1&&eye[2]>lo[2]&&eye[2]<hi[2]);
 }
});
// The 3D renderer on a stand-in WebGL context: no pixels, but every road-car path in paint()
// (chase camera, cockpit, garage preview, inspection) has to run without throwing.
test('renderer draws a road car and road-car rivals without errors',async()=>{
 const ids=new Map(),id=k=>{if(!ids.has(k))ids.set(k,1000+ids.size);return ids.get(k);};
 const gl=new Proxy({},{get:(_,k)=>k==='isContextLost'?()=>false:k==='getExtension'?()=>null:k==='getParameter'?()=>'stub':
  k==='getProgramParameter'?(p,n)=>n===id('ACTIVE_UNIFORMS')?0:true:k==='getShaderParameter'?()=>true:
  typeof k==='string'&&/^[A-Z0-9_]+$/.test(k)?id(k):()=>({})});
 const ctx2d=new Proxy({},{get:(_,k)=>k==='getImageData'||k==='createImageData'?(w=1,h=1)=>({data:new Uint8ClampedArray(w*h*4)}):k==='measureText'?()=>({width:10}):()=>({addColorStop(){}}),set:()=>true});
 const el=()=>({width:512,height:256,style:{setProperty(){}},dataset:{},getContext:t=>t==='2d'?ctx2d:gl,getBoundingClientRect:()=>({width:800,height:600}),addEventListener(){}});
 Object.assign(globalThis,{location:{search:''},matchMedia:()=>({matches:false,addEventListener(){}}),devicePixelRatio:1,
  document:{createElement:el,documentElement:{dataset:{}}}});
 const {makeView}=await import('../public/f1/src/view.js?v=10');
 const view=makeView(el(),el());view.setTrack(monza,TRACKS[0]);
 const g=makeRace(monza,ROAD_TEAMS[3],{mode:'race',guests:[ROAD_TEAMS[0],ROAD_TEAMS[1]]});
 for(let i=0;i<600;i++)step(g,{steer:clamp(-g.x*.42,-1,1)});
 for(const o of [{},{cockpit:true},{preview:true},{preview:true,inspection:2}])view.paint(g,{frame:16,...o});
});
