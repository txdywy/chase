import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=56';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=58';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6012);await loadCars([t]);const r=t.road,G=roadGeometry(r);
test('original 1968 US purple Deora, red and yellow factory surfboards; no fabricated hinge',()=>{
 assert.equal(r.physicalSku,'6210');assert.equal(r.vintageReleaseYear,1968);assert.equal(seriesOf(t),'vintage');assert.ok(!r.open&&r.physicalPlainPaint&&G.S.cabin.periodSeat&&r.physicalEdition.includes('original-us-boards'));assert.equal(r.tyres.front,r.tyres.rear);
 assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6210'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));
});
test('Deora 5 LODs: two separate original short-skeg boards, black deck, four identical-size redlines and actual glass',()=>{
 const board=[lin('#cf231c'),lin('#f2cd24')],bed=lin('#25282a');let prev=0;
 for(const lod of [-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));
 let a=0,b=0,glass=0,ring=0,deck=0,skeg=[0,0],n=[0,0],ranges=[[Infinity,-Infinity],[Infinity,-Infinity]];
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,k=v[i+9],f=Math.floor(v[i+16]+1e-5);
 assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(f<6);if(f===1)a++;if(f===2)b++;if((f===1||f===2)&&v[i+6]>.5&&v[i+7]<.025&&v[i+8]<.04)ring++;if(k===K.GLASS)glass++;
 if(bed.every((q,j)=>Math.abs(q-v[i+6+j])<1e-5)&&d>2.1&&d<4.45)deck++;
 for(let j=0;j<2;j++)if(board[j].every((q,k)=>Math.abs(q-v[i+6+k])<1e-5)){assert.equal(f,0);assert.ok(j===0?x>.04:x<-.04);n[j]++;ranges[j][0]=Math.min(d,ranges[j][0]);ranges[j][1]=Math.max(d,ranges[j][1]);if(y>1.03&&d>3.65)skeg[j]++;}
 }
 assert.ok(a>100&&b>100&&glass>40&&deck>60);assert.ok(n.every(v=>v>100)&&skeg.every(v=>v>12)&&ranges.every(([a,b])=>a<1.8&&b>4.25));if(lod>=1)assert.ok(ring>30);
 }
});

test('US surfboard tails close at the centreline and upper skins face up',()=>{
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(r,lod);
  for(const [sign,paint] of [[1,'#cf231c'],[-1,'#f2cd24']]){
   const c=lin(paint);
   let upper=0,tip=0,tipHeight;
   for(let i=0;i<v.length;i+=STRIDE){
    if(!c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5))continue;
    const d=v[i+2]-G.z0;
    if(d>4.2979){
     assert.ok(Math.abs(v[i]-sign*.367)<.0001);
     tipHeight??=v[i+1];assert.equal(v[i+1],tipHeight);assert.ok(tipHeight>.918&&tipHeight<.926);
     tip++;
    }
    if(d>2.68&&d<3.39&&v[i+1]>.95){
     assert.ok(v[i+4]>.85);
     upper++;
    }
   }
   assert.ok(upper>0&&tip>0,paint+' LOD '+lod);
  }
 }
});
