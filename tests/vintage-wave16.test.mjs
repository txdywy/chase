import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=57';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=59';import{site}from'../scripts/site.mjs';
const cars=ROAD_TEAMS.filter(t=>[6024,6025,6026,6027].includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);
test('four original 1969 Hong Kong Grand Prix castings with separate SKU, shape, source and applied paper markings',()=>{
 assert.deepEqual(cars.map(t=>t.road.physicalSku),['6262','6263','6264','6265']);const source=site().get('f1/sources.html'),cat=makeGarageCatalog(ROAD_TEAMS);for(const t of cars){const r=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(r.vintageReleaseYear,1969);assert.equal(r.open,undefined);assert.equal(r.physicalVectorLivery,true);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(cat.byId.get(t.id).text,r.physicalSku));assert.equal(source.split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));assert.ok(!ROAD_PAINT[r.key].finishes[0].art);}
 const sections=cars.map(t=>JSON.stringify(roadGeometry(t.road).S.body));assert.equal(new Set(sections).size,4);
});
test('five LODs per exact casting: exposed wheel linkages, tinted screens, redline rolling wheels, no fake lamps or opening part',()=>{
 const blue=lin('#4b92b8'),bright=lin('#e0e1de');for(const t of cars){let previous=0;const r=t.road,G=roadGeometry(r);for(const lod of[-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>previous);previous=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));let f=0,b=0,glass=0,red=0,metal=0,chrome=0,left=0,right=0,frontPart=0,rearPart=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,flag=Math.floor(v[i+16]+1e-5),k=v[i+9];assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(d>=-.06&&d<=r.dims.length+.06);assert.ok(Math.abs(x)<=r.dims.width/2+.03);assert.ok(y>=-.003&&y<r.dims.height+.09);assert.ok(flag<6);assert.notEqual(k,K.LIGHT);if(flag===2)f++;if(flag===1)b++;if((flag===1||flag===2)&&v[i+6]>.45&&v[i+7]<.025&&v[i+8]<.04)red++;if(k===K.GLASS){glass++;assert.equal(flag,0);assert.ok(blue.every((q,j)=>Math.abs(v[i+6+j]-q)<1e-4));if(x<-.01)left++;if(x>.01)right++;}
 if(flag===0&&k===K.METAL){metal++;if(Math.abs(d-G.S.front)<.12&&Math.abs(x)>.35)frontPart++;if(Math.abs(d-G.S.front-G.WB)<.12&&Math.abs(x)>.35)rearPart++;}
 if(flag===0&&d>2.5&&y>.55&&bright.every((q,j)=>Math.abs(v[i+6+j]-q)<1e-4))chrome++;
 }
 assert.ok(f>100&&b>100&&glass>20&&metal>50&&frontPart>10&&rearPart>10,[t.id,lod,f,b,glass,metal,frontPart,rearPart]);if(lod>=1)assert.ok(red>30);assert.ok(chrome>20,[t.id,lod,chrome]);if(t.id===6027)assert.ok(left>right*3,[left,right]);else assert.ok(left>20&&right>20);
 }}
});

test('Shelby 6265 is not two cockpits: raised right turbine deck is solid across the full opening',()=>{
 const r=cars.find(t=>t.id===6027).road,G=roadGeometry(r),{v,i}=buildRoadCar(r,3);
 const top=(x,d)=>{const z=d+G.z0;let h=-Infinity;for(let k=0;k<i.length;k+=3){
  const [a,b,c]=[i[k],i[k+1],i[k+2]].map(j=>v.slice(j*STRIDE,j*STRIDE+3)),den=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);
  if(Math.abs(den)<1e-9)continue;
  const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/den,w=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/den;
  if(u>=-1e-5&&w>=-1e-5&&u+w<=1.00001)h=Math.max(h,a[1]*u+b[1]*w+c[1]*(1-u-w));
 }return h;};
 for(const d of [1.5,1.9,2.3,2.6])for(const x of [.065,.15,.25,.35,.43,.46])assert.ok(top(x,d)>.60,[x,d,top(x,d)]);
 assert.ok(top(.25,2.1)-top(-.235,2.1)>.13,'offset cockpit aperture is open, turbine deck is solid');
});
test('6262 wrap meets both side panes, silver intake rises behind seat and print is right only',()=>{
 const r=cars.find(c=>c.id===6024).road,G=roadGeometry(r),silver=lin('#e0e1de'),paper=lin('#f3ece3');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),edges=new Map();let cap=0,print=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0;
   if(v[i+9]===K.GLASS&&Math.abs(x)>.23&&(Math.abs(d-1.625)<1e-5||Math.abs(d-1.876)<1e-5)){
    const key=[x,y,v[i+2]].join(',');edges.set(key,(edges.get(key)||0)+1);
   }
   if(d>2.64&&d<3.05&&y>.76&&Math.abs(x)>.13&&silver.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5))cap++;
   if(d>1.6&&d<2.36&&paper.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5)){
    assert.ok(x>.44);assert.ok(v[i+3]>.85);print++;
   }
  }
  assert.equal(edges.size,4);assert.ok([...edges.values()].every(n=>n>=2));assert.ok(cap>3,String(cap));assert.ok(print>=40,String(print));
 }
});
test('6263 nose reads 48 from the front, eight inlet wells and two exhausts share the chrome bridge',()=>{
 const r=cars.find(c=>c.id===6025).road,G=roadGeometry(r),ink=lin('#182020'),silver=lin('#e0e1de');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),wells=new Set(),tips=new Set();let four=0,eight=0,bridge=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0;
   if(silver.every((c,j)=>Math.abs(v[i+6+j]-c)<1e-5)&&d>3.73&&d<3.86&&Math.abs(x)<.11&&y>.73)bridge++;
   if(!ink.every((c,j)=>Math.abs(v[i+6+j]-c)<1e-5))continue;
   if(d>.84&&d<1.07&&Math.abs(x)<.16&&y>.48){
    assert.ok(v[i+4]>.8);
    if(x>0&&Math.abs(d-.866)<.001)four++;
    if(x<0&&Math.abs(d-.996)<.001)eight++;
   }
   if(Math.abs(y-.77)<1e-5){
    const j=Math.round((d-2.548)/.145);
    if(j>=0&&j<4&&Math.abs(Math.hypot(Math.abs(x)-.132,d-2.548-.145*j)-.041)<1e-5)wells.add(j+(x<0?4:0));
   }
   if(Math.abs(d-3.962)<1e-5&&Math.abs(Math.hypot(Math.abs(x)-.165,y-.753)-.045)<1e-5)tips.add(Math.sign(x));
  }
  assert.ok(four>=4&&eight>=4);assert.equal(wells.size,8);assert.equal(tips.size,2);assert.ok(bridge>=2);
 }
});
test('6264 three outward number ones, eight raised inlets and two separate low exhaust mouths',()=>{
 const r=cars.find(c=>c.id===6026).road,G=roadGeometry(r),ink=lin('#182020');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),inlets=new Set(),tips=new Set();let nose=0,left=0,right=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0;
   if(!ink.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5))continue;
   if(Math.abs(x)<.08&&y>.52&&d>.63&&d<.84){assert.ok(v[i+4]>.8);nose++;}
   if(Math.abs(x)>.40&&d>1.62&&d<1.84&&y>.34&&y<.55){
    assert.ok(Math.sign(x)*v[i+3]>.8);if(x<0)left++;else right++;
   }
   if(Math.abs(y-.874)<1e-5){
    const j=Math.round((d-2.538)/.144);
    if(j>=0&&j<4&&Math.abs(Math.hypot(Math.abs(x)-.147,d-2.538-.144*j)-.045)<1e-5)inlets.add(j+(x<0?4:0));
   }
   if(Math.abs(d-3.946)<1e-5&&Math.abs(Math.hypot(Math.abs(x)-.175,y-.695)-.045)<1e-5)tips.add(Math.sign(x));
  }
  assert.ok(Math.min(nose,left,right)>=24);assert.equal(inlets.size,8);assert.equal(tips.size,2);
 }
});
test('6265 silver grille has seven ribs, side and rear numerals face out and the blue screen meets both returns',()=>{
 const r=cars.find(c=>c.id===6027).road,G=roadGeometry(r),ink=lin('#a62528'),silver=lin('#e0e1de');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),ribs=new Set(),edges=new Map();let sides=[0,0],rear=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0;
   if(v[i+9]===K.GLASS&&(Math.abs(d-1.625)<1e-5||Math.abs(d-1.876)<1e-5)&&Math.abs(x+.235)>.19){
    const key=[x,y,v[i+2]].join(',');edges.set(key,(edges.get(key)||0)+1);
   }
   if(silver.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5)&&y>.842&&x>.13&&d>2.74&&d<2.96)
    ribs.add(Math.round((d-2.85)/(.106*.282)));
   if(!ink.every((c,j)=>Math.abs(c-v[i+6+j])<1e-5))continue;
   if(Math.abs(x)>.56){assert.ok(Math.sign(x)*v[i+3]>.7);sides[+(x>0)]++;}
   if(x<0&&d>2.97&&d<3.24&&y>.6){assert.ok(v[i+4]>.7);rear++;}
  }
  assert.equal(edges.size,4);assert.ok([...edges.values()].every(n=>n>=2));
  assert.equal(ribs.size,7);assert.ok(Math.min(...sides,rear)>40);
 }
});
