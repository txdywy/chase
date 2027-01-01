import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=55';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=57';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6011);await loadCars([t]);const r=t.road,G=roadGeometry(r);
test('documented original green US 6214 independent of later RLC; real paper livery and tail hinge',()=>{
 assert.equal(r.physicalSku,'6214');assert.equal(r.vintageReleaseYear,1968);assert.equal(seriesOf(t),'vintage');assert.equal(r.open.view,3);assert.ok(r.physicalVectorLivery&&G.S.rhd&&r.physicalEdition.includes('early-opening-hatch'));
 assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6214'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));
});
test('J-Car 5 LODs: true rear clam shell, unpainted static engine, RHD, separate sticker on moving hatch, original redline wheels',()=>{
 const paper=lin('#eeeae0');let prev=0;
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));
 let a=0,b=0,glass=0,ring=0,moving=0,motor=0,sticker=0,movingSticker=0,steer=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5),isPaper=paper.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5);
 assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;if(k===K.GLASS){glass++;assert.ok(f<6);}if(f===3){assert.ok(v[i+13]>.32);steer++;}
 if(f>=6){assert.equal(f,7);assert.equal(lod,3);assert.ok(d>=2.40&&d<=4.22);assert.ok(Math.abs(v[i+15]-G.z0-4.08)<1e-5);moving++;if(isPaper)movingSticker++;}if(f===0&&k===K.METAL&&d>2.5&&d<4.1&&y>.4)motor++;if(isPaper)sticker++;
 }
 for(let i=0;i<m.i.length;i+=3){const fs=m.i.slice(i,i+3).map(j=>Math.floor(m.v[j*STRIDE+16]+1e-5));if(fs.some(v=>v>=6))assert.ok(fs.every(v=>v===7));}
 assert.ok(a>100&&b>100&&glass>30);
 if(lod>=0)assert.ok(sticker>100);if(lod>=1)assert.ok(ring>30);if(lod===3)assert.ok(moving>1000&&motor>200&&movingSticker>120&&steer>100,[moving,motor,movingSticker,steer]);else assert.equal(moving,0);
 }
});

test('6214 seven pressed vents on each hatch flank follow the early hinge',()=>{
 const {v}=buildRoadCar(r,3),slots=[new Set(),new Set()];
 const throat=lin(r.paint).map(c=>c*.22);
 for(let i=0;i<v.length;i+=STRIDE){
  const x=v[i],d=v[i+2]-G.z0;
  if(d<3.66||d>3.95||Math.abs(x)<.567||Math.abs(x)>.706||v[i+1]<.69)continue;
  if(!throat.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5))continue;
  assert.equal(Math.floor(v[i+16]+1e-5),7);
  assert.ok(v[i+4]>0,'slot faces away from the hatch');
  slots[Number(x>0)].add(Math.round((d-3.691)/.039));
 }
 for(const bank of slots)assert.deepEqual([...bank].sort(),[0,1,2,3,4,5,6]);
});
