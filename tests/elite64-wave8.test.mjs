import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=56';import{ELITE_ART}from'../public/f1/src/roadelite-data.js?v=1';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=58';import{STRIDE}from'../public/f1/src/mesh.js?v=5';import{site}from'../scripts/site.mjs';import{createHash}from'node:crypto';
const records=[[4013,'JNF04',4009],[4014,'JNF05',4001],[4015,'JNF07',4004]];const teams=ROAD_TEAMS.filter(t=>records.some(a=>a[0]===t.id||a[2]===t.id));await loadCars(teams);
const hash=m=>createHash('sha256').update(Buffer.from(m.v.buffer,m.v.byteOffset,m.v.byteLength)).update(Buffer.from(m.i.buffer,m.i.byteOffset,m.i.byteLength)).digest('hex');
for(const [id,sku,orig]of records){const t=teams.find(t=>t.id===id),o=teams.find(t=>t.id===orig);
 test(sku+' one official new physical variant, no virtual duplicate, matching tooling and independent paint',()=>{assert.equal(t.road.physicalSku,sku);assert.equal(seriesOf(t),'elite');assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku===sku).length,1);assert.equal(t.road.eliteReleaseYear,2026);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(id).text,sku));assert.ok(site().get('f1/sources.html').includes('id="elite-'+sku.toLowerCase()+'"'));assert.equal(ROAD_PAINT[t.road.key].finishes[0].art,1);assert.notEqual(ROAD_PAINT[t.road.key].finishes[0].name,ROAD_PAINT[o.road.key].finishes[0].name);assert.notEqual(ELITE_ART[t.road.key][0].toString(),ELITE_ART[o.road.key][0].toString());assert.deepEqual(t.road.dims,o.road.dims);assert.deepEqual(t.road.open,o.road.open);});
 test(sku+' 5 LOD stable and true physical opening flags retained only in studio',()=>{let prev=0;for(const l of [-1,0,1,2,3]){let m=buildRoadCar(t.road,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:13000));prev=m.i.length;const flags=new Set();for(let i=0;i<m.i.length;i+=3){let f=m.v[m.i[i]*STRIDE+16];if(f>=7){assert.equal(l,3);assert.equal(f,m.v[m.i[i+1]*STRIDE+16]);assert.equal(f,m.v[m.i[i+2]*STRIDE+16]);flags.add(f);}}if(id===4013&&l===3)assert.deepEqual([...flags].sort(),[24.5,25.5,26.5]);else if(id===4014&&l===3)assert.ok(flags.size>0);else assert.equal(flags.size,0);}assert.notEqual(hash(buildRoadCar(t.road,3)),hash(buildRoadCar(o.road,3)));});
}

const t=ROAD_TEAMS.find(t=>t.id===4015);await loadCars([t]);
const G=roadGeometry(t.road),rgb=(v,i,r,g,b)=>[r,g,b].every((n,j)=>Math.abs(v[i+6+j]-n)<1e-5);
test('JNF07 exact physical SKU, independent PlayStation edition and five bounded LODs',()=>{
 assert.equal(t.road.physicalSku,'JNF07');assert.equal(t.road.key,'elite-jnf07');assert.equal(G.WB,2.34);let prev=0;
 for(const l of [-1,0,1,2,3]){let m=buildRoadCar(t.road,l),n=m.i.length/3;assert.ok(n>prev&&n<(l===3?80000:l===2?32000:12000),String(l)+': '+n);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));prev=n;}
});
test('JNF07 actual clear silver projector, distinct amber and reversing lights, real bumper relief',()=>{
 const m=buildRoadCar(t.road,3),v=m.v;let clear=0,flutes=0,amber=0,reverse=0,glass=0;
 for(let i=0;i<v.length;i+=STRIDE){const d=v[i+2]-G.z0;if(d<.65&&rgb(v,i,.84,.88,.91))clear++;if(d<.65&&rgb(v,i,.88,.91,.93))flutes++;if(rgb(v,i,.90,.39,.012))amber++;if(d>3.85&&rgb(v,i,.76,.68,.54))reverse++;if(v[i+9]===5&&d>1.7&&d<3.24)glass++;}
 assert.ok(clear>100&&flutes>30&&amber>50&&reverse>10&&glass>500,[clear,flutes,amber,reverse,glass].join(','));
 assert.ok(G.S.relief(.1,.30,1)<-.05&&G.S.relief(.2,.28,-1)<-.035);
 assert.ok(G.S.cabin.separateGlazing.inset>.01&&G.S.cabin.sideProfile[0][0]>=1.7,'separate physical recess and independently fitted aperture');
});

test('JNF04 shares HGW14 detachable geometry and has a separate smoked engine cover',()=>{
 const modules=id=>{
  const car=teams.find(t=>t.id===id).road,{v}=buildRoadCar(car,3);
  const pieces=[[],[],[]];
  let smoked=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const part=v[i+16]-24.5;
   if(!pieces[part])continue;
   pieces[part].push(...v.subarray(i,i+3),...v.subarray(i+13,i+16));
   if(part===0&&v[i+9]===5)smoked++;
  }
  assert.ok(pieces.every(p=>p.length>100));
  assert.equal(smoked>100,id===4013);
  return pieces;
 };
 assert.deepEqual(modules(4013),modules(4009));
});

test('JNF05 gullwing glass lifts clear and vermilion rockers face outwards',()=>{
 const car=teams.find(t=>t.id===4014).road,{z0}=roadGeometry(car);
 const {v}=buildRoadCar(car,3);
 for(const sign of [-1,1]){
  let pane=0,bridge=0,rocker=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=sign*v[i],y=v[i+1],d=v[i+2]-z0;
   if(d<1.95||d>2.39)continue;
   if(x>.54&&y>.93&&y<1.16&&v[i+9]===5&&v[i+16]===9.5)pane++;
   if(x>.54&&y>.86&&y<.91&&v[i+16]===0&&Math.abs(v[i+10]-.23)<1e-5)bridge++;
   if(x>.7&&y<.36&&v[i+6]>.7&&v[i+7]<.09){
    assert.ok(sign*v[i+3]>0);
    rocker++;
   }
  }
  assert.ok(pane>20&&bridge===0&&rocker>10,JSON.stringify({sign,pane,bridge,rocker}));
 }
});
