import test from'node:test';import assert from'node:assert/strict';import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=53';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=55';import{site}from'../scripts/site.mjs';
const cars=ROAD_TEAMS.filter(t=>[5015,5016].includes(t.id)).sort((a,b)=>a.id-b.id),donors=ROAD_TEAMS.filter(t=>['nft-hlp61','nft-hlp62'].includes(t.road.key));await loadCars([...cars,...donors]);
test('distinct physical HPJ32 and HPJ28 Arsham Silkstone castings with independent pastel material and registration',()=>{assert.deepEqual(cars.map(t=>t.road.physicalSku),['HPJ32','HPJ28']);for(const t of cars){let r=t.road;assert.equal(seriesOf(t),'designer');assert.ok(r.physicalPlainPaint&&!r.open);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,r.physicalSku));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(!ROAD_PAINT[r.key].finishes[0].art);}});
const facets={5015:['#a77c76','#bf918a','#d6aaa2','#ead0c7','#f0d9d2'].map(lin),5016:['#6c9ba9','#87b2bd','#abcbd3','#c4dfe1','#e4eef0'].map(lin)};
test('five valid LODs per sculptural SKU: opaque canopy, pastel tires, faceted physical crystals, no glowing/fake opening parts',()=>{
 for(const t of cars){const r=t.road,G=roadGeometry(r);let prev=0;for(const d of[-1,0,1,2,3]){const m=buildRoadCar(r,d);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(d===3?80000:d===2?32000:12000));if(d===2)assert.ok(m.v.length/STRIDE<22000);let f=0,b=0,facetsCount=0,tyres=0,colors=new Set(),metal=0;for(let k=0;k<m.v.length;k+=STRIDE){const v=m.v,[x,y,z]=v.slice(k,k+3),dist=z-G.z0,kind=v[k+9],flag=Math.floor(v[k+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.001);assert.ok(Math.abs(x)<=r.dims.width/2+.07&&dist>-.07&&dist<r.dims.length+.08&&y>=-.002&&y<r.dims.height+.08);assert.ok(flag<3,'no hidden steering or fictional opening');assert.notEqual(kind,K.GLASS);assert.notEqual(kind,K.LIGHT);if(flag===2)f++;if(flag===1)b++;if(kind===K.METAL)metal++;if(kind===K.RUBBER&&(flag===1||flag===2)&&v[k+6]>.4&&v[k+7]>.4&&v[k+8]>.4)tyres++;
  for(const [j,c]of facets[t.id].entries())if(flag===0&&kind===K.COLOR&&c.every((q,i)=>Math.abs(q-v[k+6+i])<1e-5)){facetsCount++;colors.add(j);}
 }assert.ok(f>100&&b>100&&tyres>100&&metal>0&&facetsCount>70&&colors.size===5,[t.id,d,f,b,tyres,metal,facetsCount,colors.size]);}}
});
function top(m,G,x,d){const z=d+G.z0,{v,i}=m;let ymax=-Infinity;for(let k=0;k<i.length;k+=3){const[a,b,c]=[i[k],i[k+1],i[k+2]].map(j=>v.slice(j*STRIDE,j*STRIDE+3)),den=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(Math.abs(den)<1e-9)continue;const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/den,w=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/den;if(u>=-1e-5&&w>=-1e-5&&u+w<=1.00001)ymax=Math.max(ymax,a[1]*u+b[1]*w+c[1]*(1-u-w));}return ymax;}
test('actual recessed sculptural geometry: measured points in the casting sink below the original die-cast donor, not flat printed fake cracks',()=>{
 for(const [id,key,d0,x0,dr,xr]of[[5015,'nft-hlp61',.68,-.20,.25,.13],[5016,'nft-hlp62',1.57,-.39,.14,.09]]){const r=cars.find(t=>t.id===id).road,b=donors.find(t=>t.road.key===key).road,rm=buildRoadCar(r,3),bm=buildRoadCar(b,3),rg=roadGeometry(r),bg=roadGeometry(b);let count=0;const gaps=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++){let d=d0+dr*(i-2)/2,x=x0+xr*(j-2)/2,a=top(rm,rg,x,d),v=top(bm,bg,x,d);assert.ok(Number.isFinite(a)&&Number.isFinite(v));let g=v-a;gaps.push(g);if(g>.012)count++;}assert.ok(count>=3,[id,count,gaps]);}
});

test('HPJ32 has low paired blowers with four curved runners per bank and a raised undertray',()=>{
 const r=cars.find(t=>t.id===5015).road,G=roadGeometry(r);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(r,lod);
  const ribs=[new Set(),new Set()];
  for(let k=0;k<v.length;k+=STRIDE){
   const x=Math.abs(v[k]),y=v[k+1],d=v[k+2]-G.z0;
   if(v[k+16]!==0)continue;
   if(d>1.58&&d<1.98&&x>.49&&x<.81){
    assert.ok(y<.90);
    if(x>.60&&x<.75&&y>.814)ribs[Number(v[k]>0)].add(Math.round((d-1.606)/.102));
   }
  }
  for(const bank of ribs)assert.deepEqual([...bank].sort(),[0,1,2,3]);
  assert.ok(G.S.hem(2.6,0)>.18);
 }
});

test('HPJ28 has four rounded outlets per side, raised blower and a continuous rolled tail',()=>{
 const r=cars.find(t=>t.id===5016).road,G=roadGeometry(r);
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),pipes=[new Set(),new Set()];
  let scoop=0,roof=0,tail=0;
  for(let k=0;k<v.length;k+=STRIDE){
   if(v[k+16]!==0)continue;
   const x=Math.abs(v[k]),y=v[k+1],d=v[k+2]-G.z0;
   if(d>4.4){tail++;assert.ok(y>.25,'bumper below the undertray');}
   if(d>.62&&d<1.19&&x<.20&&y>1.417)scoop++;
   if(d>2.51&&d<2.96&&x<.53&&y>1.30)roof++;
   if(x>.989&&y<.24&&d>1.3&&d<1.86)pipes[Number(v[k]>0)].add(Math.round((d-1.374)/.132));
  }
  for(const side of pipes)assert.deepEqual([...side].sort(),[0,1,2,3]);
  assert.ok(scoop>=4&&roof>5&&tail>10,[lod,scoop,roof,tail].join(' '));
 }
});
