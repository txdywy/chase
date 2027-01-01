import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=58';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=60';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6019),r=t.road;await loadCars([t]);const G=roadGeometry(r);
test('1969 Show n Go catalog: all four original Gilford concepts as distinct physical castings, Torero truthful opening bonnet',()=>{const a=ROAD_TEAMS.filter(t=>t.road.vintageReleaseYear===1969&&t.road.collection.startsWith('SHOW N GO'));assert.deepEqual(a.map(t=>+t.road.physicalSku).sort(),[6258,6259,6260,6261]);assert.equal(new Set(a.map(t=>t.road.physicalEdition)).size,4);assert.equal(r.physicalSku,'6260');assert.ok(r.physicalPlainPaint&&r.physicalEdition.includes('cream-bearing'));assert.equal(seriesOf(t),'vintage');assert.equal(r.open.view,2);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6260'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));});
test('6260 five LODs: genuinely openable rectangular hood, fixed shallow cast Hemi, clear static windshield, stable original redlines',()=>{
 let prev=0;
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));let a=0,b=0,glass=0,ring=0,moving=0,motor=0,tail=0,steer=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(Math.abs(x)<r.dims.width/2+.06&&d>-.06&&d<r.dims.length+.06&&y>=-.002&&y<r.dims.height+.10);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;
 if(k===K.GLASS){glass++;assert.equal(f,0);}if(f===3)steer++;if(k===K.LIGHT){tail++;assert.ok(f===0&&d>4.25);}if(f>=6){assert.equal(f,7);assert.equal(lod,3);assert.ok(d>=.175&&d<1.66&&Math.abs(x)<.58);assert.ok(Math.abs(v[i+15]-G.z0-1.63)<1e-5);moving++;}if(f===0&&k===K.METAL&&d>.4&&d<1.54&&y>.4)motor++;
 }
 for(let i=0;i<m.i.length;i+=3){const fs=m.i.slice(i,i+3).map(j=>Math.floor(m.v[j*STRIDE+16]+1e-5));if(fs.some(v=>v>=6))assert.ok(fs.every(v=>v===7));}
 assert.ok(a>100&&b>100&&glass>30&&tail>10);if(lod>=1)assert.ok(ring>30);if(lod===3)assert.ok(moving>1000&&motor>150&&steer>100,[moving,motor,steer]);else assert.equal(moving,0);
 }
});
test('6260 closed bonnet actually clears every fixed engine casting surface',()=>{
 const {v,i}=buildRoadCar(r,3),P=lin(r.paint),tops=[];
 for(let j=0;j<i.length;j+=3){const tri=[i[j],i[j+1],i[j+2]].map(k=>k*STRIDE);if(!tri.every(o=>Math.floor(v[o+16]+1e-5)===7&&P.every((c,k)=>Math.abs(c-v[o+6+k])<.0001)))continue;
  const [[ax,ay,az],[bx,by,bz],[cx,cy,cz]]=tri.map(o=>v.slice(o,o+3)),det=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(Math.abs(det)>1e-7)tops.push([ax,ay,az,bx,by,bz,cx,cy,cz,det]);}
 let covered=0,high=0;
 for(let o=0;o<v.length;o+=STRIDE){const [x,y,z]=v.slice(o,o+3),d=z-G.z0;if(Math.floor(v[o+16]+1e-5)!==0||v[o+9]!==K.METAL||Math.abs(x)>.44||d<.35||d>1.48||y<.37)continue;let surface=-Infinity;
  for(const[ax,ay,az,bx,by,bz,cx,cy,cz,det]of tops){const a=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/det,b=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/det;if(a>=-1e-5&&b>=-1e-5&&a+b<=1.00001)surface=Math.max(surface,a*ay+b*by+(1-a-b)*cy);}
  if(Number.isFinite(surface)){covered++;if(y>surface-.002)high++;}
 }
 assert.ok(covered>250,'projected actual fixed cast engine against actual lid');assert.equal(high,0,'no silver engine can protrude into the painted closed lid');
});

test('6260 outward wrap glass and paired banks of four side and three rear pressed vents',()=>{
 const shade=lin(r.paint).map(c=>c*.36);
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(r,lod),sides=[new Set(),new Set()],rear=[new Set(),new Set()];
  let n=0,up=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,k=Number(x>0);
   if(v[i+9]===K.GLASS&&y>.99){n++;up+=v[i+4];}
   if(!shade.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5))continue;
   assert.equal(Math.floor(v[i+16]+1e-5),0);
   if(d<2&&v[i+3]*Math.sign(x)>.5)
    sides[k].add(Math.round((d-1.373-.039*(y-.339)/.275)/.094));
   if(d>3.7&&v[i+4]>.5)
    rear[k].add(Math.round((d-3.765-.056*(Math.abs(x)-.116)/.348)/.103));
  }
  assert.ok(n>10&&up/n>.75,'upper glass '+lod);
  if(lod>=1)for(const k of [0,1]){
   assert.equal(sides[k].size,4);
   assert.equal(rear[k].size,3);
  }
 }
});
