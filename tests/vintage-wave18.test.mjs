// The 1969 American Customs and four European castings, from the original
// physical tooling, closeable period cast bonnets, US/HK glazing and wheels.
import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';
import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';
import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const ids=[6032,6033,6034,6035,6036,6037,6038,6039],cars=ROAD_TEAMS.filter(t=>ids.includes(t.id)).sort((a,b)=>a.id-b.id),withHood=new Set([6032,6033,6034,6037,6038,6039]);await loadCars(cars);
const sample=(m,f)=>[...new Set(m.i)].filter(j=>f(m.v,j*STRIDE));
const color=(v,k,c)=>c.every((n,j)=>Math.abs(n-v[k+6+j])<1e-4);
test('the official 1968 and 1969 introductory roster is complete: 16 original + 24 new physical casting numbers, not later reissues',()=>{
 const vintage=ROAD_TEAMS.filter(t=>seriesOf(t)==='vintage');const first=vintage.filter(t=>t.road.vintageReleaseYear===1968).map(t=>+t.road.physicalSku);const second=vintage.filter(t=>t.road.vintageReleaseYear===1969).map(t=>+t.road.physicalSku);
 assert.deepEqual(first.sort((a,b)=>a-b),Array.from({length:16},(_,i)=>6205+i));
 assert.deepEqual(second.sort((a,b)=>a-b),[...Array.from({length:20},(_,i)=>6250+i),6274,6275,6276,6277]);
 assert.deepEqual(cars.map(t=>t.road.physicalSku),['6266','6267','6268','6269','6274','6275','6276','6277']);
 for(const t of cars){const c=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(!!c.open,withHood.has(t.id));assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===c.physicalEdition).length,1);assert.equal(site().get('f1/sources.html').split('<li id="'+c.key+'">').length,2);assert.ok(c.sources.some(x=>x[1].startsWith('https://service.mattel.com/')));assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,c.physicalSku));assert.ok(!ROAD_PAINT[c.key].finishes[0].art);}
});
// (the bodies redrawn since are checked in vintage-redline.test.mjs)
test('the five castings with their own drawing have 5 increasing finite LODs and true bearing-style redline wheels',()=>{
 for(const t of cars.filter(t=>t.id>6034)){let previous=0;for(const lod of[-1,0,1,2,3]){const m=buildRoadCar(t.road,lod);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>previous,[t.id,lod]);previous=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32001:12000),[t.id,lod,m.i.length/3]);if(lod===2)assert.ok(m.v.length/STRIDE<=22000,[t.id,m.v.length/STRIDE]);const f=[0,0,0,0,0,0];for(const j of new Set(m.i)){const k=j*STRIDE,v=m.v,flag=Math.floor(v[k+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001,[t.id,lod,j]);if(flag===1)f[0]++;if(flag===2)f[1]++;if(v[k+9]===K.GLASS)f[2]++;if(flag===7)f[3]++;if(flag===1&&color(v,k,[.72,.016,.020]))f[4]++;if(flag===2&&color(v,k,[.72,.016,.020]))f[5]++;}
 assert.ok(f[0]>30&&f[1]>30&&f[2]>10&&f[4]>8&&f[5]>8,[t.id,lod,f]);assert.equal(f[3]>0,withHood.has(t.id)&&lod===3,[t.id,lod,f[3]]);
 }}
});
// (the bonnets of 6275 and 6277 are shut against the cowl and hinge at the nose, as the photographs of the castings show)
test('true original hood geometry: the hinged lids isolated, 280 SL and Mistral pivot at the nose while the Rolls pivots near the firewall',()=>{
 const pins={6037:.05,6038:1.60,6039:.315};
 for(const t of cars.filter(t=>pins[t.id])){const m=buildRoadCar(t.road,3),G=roadGeometry(t.road);const pts=sample(m,(v,k)=>v[k+16]>=7&&v[k+16]<8&&Math.abs(v[k+15]-G.z0-pins[t.id])<1e-4);assert.ok(pts.length>200,[t.id,pts.length]);for(let q=0;q<m.i.length;q+=3){const f=m.i.slice(q,q+3).map(j=>m.v[j*STRIDE+16]);if(f.some(n=>n>=7&&n<8))assert.ok(f.every(n=>n>=7&&n<8),[t.id,q,f]);}}
});
test('US Police Cruiser factory vector markings and genuine red beacon, HK side-loader two colored side boards and large tinted roof',()=>{
 const police=cars.find(t=>t.id===6035),p=buildRoadCar(police.road,3),G=roadGeometry(police.road),ink=lin('#181918'),red=lin('#c51725');
 assert.ok(sample(p,(v,k)=>v[k+16]===0&&Math.abs(v[k])>.84&&v[k+1]>.44&&v[k+1]<.80&&v[k+2]-G.z0>1.7&&v[k+2]-G.z0<3.72&&color(v,k,ink)).length>45);
 assert.ok(sample(p,(v,k)=>v[k+9]===K.GLASS&&v[k+1]>1.46&&color(v,k,red)).length>25);
 const bb=cars.find(t=>t.id===6036),g=roadGeometry(bb.road);for(const l of [-1,0,1,2,3]){const m=buildRoadCar(bb.road,l),glass=lin('#3b84a3');
 for(const col of [[.98,.28,.018],[.96,.67,.022]])assert.ok(sample(m,(v,k)=>Math.abs(v[k])>.68&&color(v,k,col)).length>6,[l,col]);
 assert.ok(sample(m,(v,k)=>v[k+9]===K.GLASS&&v[k+1]>1.57&&Math.abs(v[k])<.53&&v[k+2]-g.z0>1&&v[k+2]-g.z0<3.5&&color(v,k,glass)).length>2,[l,'original panoramic roof']);
 assert.equal(sample(m,(v,k)=>v[k+2]-g.z0>4.0&&Math.abs(v[k])<.40&&([.98,.28,.018].every((n,j)=>Math.abs(n-v[k+6+j])<1e-4)||[.96,.67,.022].every((n,j)=>Math.abs(n-v[k+6+j])<1e-4))).length,0);
 }
});
test('6266 seven upright grille ribs face forward, spare pressing faces aft, paired orange lamps stay fixed',()=>{
 const r=cars.find(t=>t.id===6032).road,G=roadGeometry(r);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),ribs=new Set(),lamps=new Set();let crown=0,hood=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,f=Math.floor(v[i+16]+1e-5);
   if(d<-.065&&Math.abs(v[i+6]-.61)<1e-5&&Math.abs(x/.067-Math.round(x/.067))<1e-4){
    assert.equal(f,0);if(v[i+5]<-.90)ribs.add(Math.round(x/.067));
   }
   if(d>5.25&&Math.abs(x)>.79&&v[i+9]===K.LIGHT&&Math.abs(v[i+7]-.176)<1e-5){
    assert.equal(f,0);lamps.add(Math.sign(x));
   }
   if(d>5.35&&y>.545&&y<.83&&Math.abs(x)<.19&&v[i+5]>.7&&f===0)crown++;
   if(f>=6&&d>.25&&d<1.50&&y>.79)hood++;
  }
  assert.equal(ribs.size,7);assert.equal(lamps.size,2);assert.ok(crown>10);if(lod===3)assert.ok(hood>30);
 }
});
