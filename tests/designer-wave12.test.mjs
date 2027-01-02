import test from'node:test';import assert from'node:assert/strict';import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const cars=ROAD_TEAMS.filter(t=>[5018,5019,5020,5021].includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);
test('four unique physical Arsham SKUs, independent catalog and opaque fixed original sculpture',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['HPJ27','HPJ31','HPJ33','HPJ34']);for(const t of cars){let r=t.road;assert.equal(seriesOf(t),'designer');assert.ok(r.physicalPlainPaint&&!r.open);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,r.physicalSku));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(!ROAD_PAINT[r.key].finishes[0].art);}});
const facets={5018:['#aaa9a5','#c6c5bd','#e0ded7','#b5b4ad','#f1eee7'].map(lin),5019:['#747a77','#969b98','#c6cbc6','#a8ada9','#e0e1dc'].map(lin),5020:['#15181a','#24292b','#3e4545','#515959','#737b7b'].map(lin),5021:['#956137','#c17938','#dbac62','#b9894a','#7c553a'].map(lin)};
test('five LODs: four distinct crystal colors and relief, physical pigmented tires, no transparent lens or fake hinge',()=>{
 for(const t of cars){const r=t.road,G=roadGeometry(r);let prev=0;for(const d of[-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(d===3?67000:d===2?32000:12000),[t.id,d,m.i.length/3]);if(d===2)assert.ok(m.v.length/STRIDE<22000);let f=0,b=0,facetsCount=0,tyres=0,colors=new Set(),metal=0;
 for(let k=0;k<m.v.length;k+=STRIDE){const v=m.v,[x,y,z]=v.slice(k,k+3),dist=z-G.z0,kind=v[k+9],flag=Math.floor(v[k+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001);assert.ok(flag<3,'no hidden steering or fictional opening');assert.notEqual(kind,K.GLASS);assert.notEqual(kind,K.LIGHT);if(flag===2)f++;if(flag===1)b++;if(kind===K.METAL)metal++;if(kind===K.RUBBER&&(flag===1||flag===2)&&v.slice(k+6,k+9).every(q=>q>0))tyres++;for(const [j,c]of facets[t.id].entries())if(flag===0&&kind===K.COLOR&&c.every((q,i)=>Math.abs(q-v[k+6+i])<1e-5)){facetsCount++;colors.add(j);}}
 assert.ok(f>100&&b>100&&tyres>100&&metal>0&&facetsCount>70&&colors.size===5,[t.id,d,f,b,tyres,metal,facetsCount,colors.size]);}}});
test('Safari separate roof rack and high ride height distinct from 930; bronze Deora has continuous patina vertex variation',()=>{
 const s=cars[1].road,p=cars[0].road,m=buildRoadCar(s,3),g=roadGeometry(s),pg=roadGeometry(p);
 assert.ok(g.rF>pg.rF+.02&&g.S.body[5][1]>pg.S.body[5][1]+.075);let rack=0,guards=0;for(let k=0;k<m.v.length;k+=STRIDE){const [x,y,z]=m.v.slice(k,k+3);if(m.v[k+16]===0&&y>1.46&&Math.abs(x)<.50&&z-g.z0>1.8&&z-g.z0<2.5)rack++;if(Math.abs(x)>.77&&y<.45&&z-g.z0>1.35&&z-g.z0<2.9)guards++;}assert.ok(rack>20&&guards>30,String([rack,guards]));
 const b=buildRoadCar(cars[3].road,3),palette=new Set();for(let k=0;k<b.v.length;k+=STRIDE)if(b.v[k+9]===K.COLOR&&b.v[k+16]===0&&b.v[k+7]>b.v[k+6]*1.3)palette.add(b.v.slice(k+6,k+9).map(v=>v.toFixed(3)).join(','));assert.ok(palette.size>30,palette.size);
});

test('HPJ27 solid whale-tail base, ribbed tray and asymmetric mineral positions',()=>{
 const r=cars[0].road,G=roadGeometry(r);
 for(const lod of [2,3]){
  const {v,i}=buildRoadCar(r,lod),zones=[0,0,0,0],bars=new Set();
  let roots=0;
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-G.z0;
   if(v[k+16]!==0)continue;
   if(d>3.58&&d<4.03&&Math.abs(x)>.45&&y>.685&&y<.899)roots++;
   if(d>3.44&&d<3.98&&Math.abs(x)<.01&&y>.996)bars.add(Math.round((d-3.463)*14/.493));
   if(!facets[5018].some(c=>c.every((q,n)=>Math.abs(v[k+6+n]-q)<1e-5)))continue;
   if(d<1.12&&y>.39)zones[0]++;
   else if(y>1.18&&d>1.9&&d<2.6)zones[1]++;
   else if(x>.6&&d>1.3&&d<2.04)zones[2]++;
   else if(x<-.6&&d>2.2&&d<2.93)zones[3]++;
   assert.ok(d<3.2,'clear engine grille and rear lid');
  }
  assert.ok(roots>=8&&bars.size===15,String([lod,roots,bars.size,...bars]));
  assert.ok(zones.every(n=>n>60),String(zones));
 }
});

test('HPJ31 open roof basket, four rally spots, two main lamps and exposed tread',()=>{
 const r=cars[1].road,G=roadGeometry(r);
 for(const lod of [2,3]){
  const {v,i}=buildRoadCar(r,lod),lamps=[-.624,-.348,-.116,.116,.348,.624],centres=new Set();
  let tread=0;
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-G.z0;
   if(v[k+9]===K.RUBBER&&Math.floor(v[k+16])===2&&Math.hypot(y-G.rF,v[k+2]-G.zf)>G.rF+.004)tread++;
   if(v[k+16]!==0||d>.234||y<.70||v[k+5]>-.74)continue;
   const n=lamps.findIndex(a=>Math.abs(a-x)<.006);
   if(n>=0&&Math.abs(y-(Math.abs(x)>.5?.746:.798))<.005)centres.add(n);
  }
  assert.equal(centres.size,6);
  if(lod===3)assert.ok(tread>100);
  // Intersect the raised rack with the centre plane. Each sampled gap
  // must have a clear path from overhead down to the actual car roof.
  const spans=[];
  for(let j=0;j<i.length;j+=3){
   const tri=[i[j],i[j+1],i[j+2]].map(n=>n*STRIDE);
   if(tri.every(k=>v[k+1]>1.46)&&tri.some(k=>v[k]<0)&&tri.some(k=>v[k]>0)){
    const z=tri.map(k=>v[k+2]-G.z0);spans.push([Math.min(...z),Math.max(...z)]);
   }
  }
  const hit=d=>spans.some(([a,b])=>d>=a&&d<=b);
  for(let n=0;n<4;n++){
   const d=1.945+n*.182;
   assert.ok(hit(d));
   if(n<3)assert.ok(!hit(d+.091));
  }
 }
});

test('HPJ33 preserves the descending fastback and separate asymmetric mineral clusters',()=>{
 const r=cars[2].road,G=roadGeometry(r);
 for(const level of [2,3]){
  const {v,i}=buildRoadCar(r,level),zones=new Set();
  const heights=[2.58,3.22,3.69,4.18].map(d=>({d,h:0}));
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-G.z0;
   if(v[k+16]!==0)continue;
   if(Math.abs(x)<.40)for(const row of heights)if(Math.abs(d-row.d)<.076)row.h=Math.max(row.h,y);
   if(!facets[5020].some(c=>c.every((q,n)=>Math.abs(v[k+6+n]-q)<1e-5)))continue;
   if(d<.4)zones.add('nose');
   else if(d<1.46&&Math.abs(x)<.65)zones.add(x<0?'left hood':'right hood');
   else if(y>1.24)zones.add('roof');
   else if(d>4&&Math.abs(x)<.6)zones.add('lid');
   else if(Math.abs(x)>.66)zones.add((x<0?'left ':'right ')+(d<2?'fender':d<3?'door':'quarter'));
  }
  assert.deepEqual([...zones].sort(),['door','fender'].flatMap(n=>['left '+n,'right '+n])
   .concat(['nose','left hood','right hood','roof','lid','left quarter']).sort());
  for(let n=1;n<heights.length;n++)assert.ok(heights[n-1].h-heights[n].h>.038&&heights[n].h>.88,JSON.stringify(heights));
 }
});

test('HPJ34 open rear hoop, two inset boards, paired skegs and copper on both sides of the nose',()=>{
 const r=cars[3].road,G=roadGeometry(r);
 for(const lod of [2,3]){
  const {v,i}=buildRoadCar(r,lod),fins=new Set(),nose=new Set(),boards=new Set();
  let arch=0,engine=0;
  for(const j of new Set(i)){
   const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-G.z0;
   if(v[k+16]!==0)continue;
   if(d>3.72&&d<3.89&&Math.abs(x)<.25&&y>1.09)arch++;
   if(d>3.97&&d<4.17&&Math.abs(x)<.51&&y>.92&&y<1.03)engine++;
   if(d>3.21&&d<3.47&&y>1.012&&Math.abs(x)<.47)fins.add(Math.round(x/.1));
   if(d>2.1&&d<2.95&&Math.abs(x)<.57&&y>.866&&y<.92)boards.add(Math.sign(x));
   if(d<.36&&v[k+11]>.6&&v[k+6]>v[k+7]*1.5)nose.add(Math.sign(x));
  }
  assert.ok(arch>3&&engine>25,String([arch,engine]));
  assert.deepEqual([...boards].sort(),[-1,1]);
  assert.deepEqual([...fins].sort((a,b)=>a-b),[-4,-2,2,4]);
  assert.deepEqual([...nose].sort(),[-1,1]);
 }
});
