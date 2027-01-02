import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,buildRoadCar,roadGeometry}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=59';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=61';import{STRIDE}from'../public/f1/src/mesh.js?v=5';import{site}from'../scripts/site.mjs';import{createHash}from'node:crypto';
const t=ROAD_TEAMS.find(t=>t.id===4012),r=t.road;await loadCars([t]);
const h=m=>createHash('sha256').update(Buffer.from(m.v.buffer,m.v.byteOffset,m.v.byteLength)).update(Buffer.from(m.i.buffer,m.i.byteOffset,m.i.byteLength)).digest('hex');
const bounds=m=>{let maxY=-Infinity,maxZ=-Infinity,flagged=0;for(let i=0;i<m.v.length;i+=STRIDE){maxY=Math.max(maxY,m.v[i+1]);maxZ=Math.max(maxZ,m.v[i+2]);if(m.v[i+16]>=7)flagged++;}return{maxY,maxZ,flagged}};
test('JJY51 is a single physical Elite SKU with four authentic configurations',()=>{assert.equal(r.physicalSku,'JJY51');assert.equal(seriesOf(t),'elite');assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku==='JJY51').length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'JJY51'));assert.ok(site().get('f1/sources.html').includes('id="elite-jjy51"'));assert.deepEqual(ROAD_PAINT[r.key].finishes.map(f=>f.configuration),[undefined,'bare','carrier','carrier-ramp']);assert.ok(r.open)});
test('JJY51 native five LODs and authentic hood hinge remain valid',()=>{let prev=0;for(const l of [-1,0,1,2,3]){const m=buildRoadCar(r,l),b=bounds(m);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:13000));prev=m.i.length;assert.equal(b.flagged>0,l===3);for(let i=0;i<m.i.length;i+=3){let a=m.v[m.i[i]*STRIDE+16];if(a>=7){assert.equal(l,3);assert.equal(a,m.v[m.i[i+1]*STRIDE+16]);assert.equal(a,m.v[m.i[i+2]*STRIDE+16])}}}});
test('JJY51 two rear tire bands per side rotate on the same rear axle, not a third axle',()=>{const m=buildRoadCar(r,3),G=roadGeometry(r),groups=new Set();for(let i=0;i<m.v.length;i+=STRIDE){const f=m.v[i+16];if(f!==1)continue;const x=m.v[i],y=m.v[i+1],z=m.v[i+2],pinX=m.v[i+13],pinY=m.v[i+14],pinZ=m.v[i+15];assert.ok(Math.abs(pinZ-G.zr)<1e-4);assert.ok(Math.abs(pinY-G.rR)<1e-4);if(Math.hypot(y-pinY,z-pinZ)>G.rR-.07)groups.add([Math.sign(pinX),Math.abs(x)<G.trackR/2-G.wR*.55?'inner':'outer'].join(':'));}assert.deepEqual([...groups].sort(),['-1:inner','-1:outer','1:inner','1:outer']);});
test('JJY51 trailer and ramp never enter the racing LODs; detachable deflector and two-deck trailer have real geometry',()=>{for(const l of [-1,0,1,2]){let x=h(buildRoadCar(r,l));for(const physicalConfiguration of ['carrier','carrier-ramp'])assert.equal(h(buildRoadCar({...r,physicalConfiguration},l)),x);}
 const normal=bounds(buildRoadCar(r,3)),bare=bounds(buildRoadCar({...r,physicalConfiguration:'bare'},3)),carrier=buildRoadCar({...r,physicalConfiguration:'carrier'},3),ramp=buildRoadCar({...r,physicalConfiguration:'carrier-ramp'},3),b=bounds(carrier),d=bounds(ramp);
 assert.ok(carrier.v.every(Number.isFinite)&&ramp.v.every(Number.isFinite));assert.ok(carrier.i.length/3<80000&&ramp.i.length/3<80000);assert.ok(bare.maxY<normal.maxY-.07);assert.ok(b.maxY>3&&b.maxZ>normal.maxZ+10);assert.ok(d.maxZ>b.maxZ+1.4);const z0=roadGeometry(r).z0;for(let i=0;i<carrier.v.length;i+=STRIDE)if(carrier.v[i+2]>z0+7)assert.equal(carrier.v[i+16],0);});

test('JJY51 cab seals, straight upper bed rail and lower dually flares',()=>{
 const {z0}=roadGeometry(r);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(r,lod);
  for(const sign of [-1,1]){
   let seal=0,rail=0,pod=0;
   for(let i=0;i<v.length;i+=STRIDE){
    const x=sign*v[i],y=v[i+1],d=v[i+2]-z0;
    if(d>2.1&&d<3.6&&y>1.51&&x>.6&&v[i+9]===7&&Math.abs(v[i+10]-.67)<1e-5)seal++;
    if(d>4.85&&d<5.72){
     if(y>1.42)rail=Math.max(rail,x);
     if(y>1.04&&y<1.30)pod=Math.max(pod,x);
    }
   }
   assert.ok(seal>12&&rail>.92&&rail<1.05&&pod>1.21,JSON.stringify({lod,sign,seal,rail,pod}));
  }
 }
});
