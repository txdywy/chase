import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=59';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=61';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6021),r=t.road;await loadCars([t]);const G=roadGeometry(r);
test('6256 US antifreeze 66 original with physical paper numbers, actual white wing on rear hatch and no later substitute',()=>{assert.equal(r.physicalSku,'6256');assert.equal(r.vintageReleaseYear,1969);assert.equal(seriesOf(t),'vintage');assert.equal(r.open.view,3);assert.ok(r.physicalVectorLivery&&r.physicalEdition.includes('original-white-wing-66'));assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6256'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));});
test('6256 five LODs: genuine wing/posts and 66 side papers move with opening shell, fixed engine and glass, no fake lights',()=>{
 let prev=0;const white=lin('#e9e5d8'),paper=lin('#f4f0e5');
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));let a=0,b=0,glass=0,ring=0,moving=0,motor=0,wing=0,p1=0,p2=0,post=0,sticker=0,steer=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5);assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(Math.abs(x)<r.dims.width/2+.07&&d>-.06&&d<r.dims.length+.06&&y>=-.002&&y<r.dims.height+.10);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;
 if(k===K.GLASS){glass++;assert.equal(f,0);}assert.notEqual(k,K.LIGHT,'no fictitious road lamps');if(f===3)steer++;if(f>=6){assert.equal(f,7);assert.equal(lod,3);assert.ok(d>=2.19&&d<=3.96);assert.ok(Math.abs(v[i+15]-G.z0-3.78)<1e-5);moving++;}if(f===0&&k===K.METAL&&d>2.30&&d<3.7&&y>.39)motor++;
 if(white.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5)){assert.equal(f,lod===3?7:0);if(y>1.48)wing++;if(y>1.00&&y<1.49){post++;if(x<-.37)p1++;if(x>.37)p2++;}}
 if(paper.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5)){assert.equal(f,lod===3?7:0);assert.ok(Math.abs(x)>.72&&d>2.39&&d<2.73);sticker++;}
 }
 for(let i=0;i<m.i.length;i+=3){const fs=m.i.slice(i,i+3).map(j=>Math.floor(m.v[j*STRIDE+16]+1e-5));if(fs.some(v=>v>=6))assert.ok(fs.every(v=>v===7));}
 assert.ok(a>100&&b>100&&glass>30&&wing>50&&post>20&&p1>10&&p2>10&&sticker>50,[a,b,glass,wing,post,p1,p2,sticker]);if(lod>=1)assert.ok(ring>30);if(lod===3)assert.ok(moving>1000&&motor>100&&steer>100,[moving,motor,steer]);else assert.equal(moving,0);
 }
});

test('6256 printed sixes face outward and wing tips share the foil boundary',()=>{
 const paper=lin('#f4f0e5'),wing=lin('#e9e5d8');
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(r,lod),digits=new Set(),papers=new Set(),edges=[new Map(),new Map()];
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,side=Number(x>0);
   const has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(Math.abs(x)>.72&&Math.hypot(d-2.56,y-.69)<.17&&(v[i+9]===K.COLOR||has(paper))){
    const out=Math.sign(x)*v[i+3];
    if(has(paper))assert.ok(out>.85,'paper normal '+lod);else assert.ok(out>-.1);
    assert.equal(Math.floor(v[i+16]+1e-5),lod===3?7:0);
    if(has(paper))papers.add(side);else if(v[i+6]<.05&&out>.85)digits.add(2*side+Number(d>2.56));
   }
   if(has(wing)&&Math.abs(Math.abs(x)-.86)<1e-5&&y>1.48){
    const key=y.toFixed(5)+'/'+d.toFixed(5),edge=edges[side];
    edge.set(key,(edge.get(key)||0)+1);
   }
  }
  assert.equal(papers.size,2);
  if(lod>=1)assert.equal(digits.size,4);
  for(const edge of edges){
   assert.ok(edge.size>=10);
   assert.ok([...edge.values()].every(n=>n>=2),'unmatched wing edge '+lod);
  }
 }
});

