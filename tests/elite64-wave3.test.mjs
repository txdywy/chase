import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=53';
import {makeGarageCatalog,seriesOf,matchesCatalog} from '../public/f1/src/garage.js?v=55';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>[4004,4005].includes(t.id));await loadCars(list);
test('2025 physical Elite SKU identity and source anchors',()=>{assert.deepEqual(list.map(t=>t.road.physicalSku),['HWR94','HWG05']);assert.equal(new Set(ROAD_TEAMS.map(t=>t.id)).size,ROAD_TEAMS.length);
 const catalog=makeGarageCatalog(ROAD_TEAMS),files=site();for(const t of list){assert.equal(seriesOf(t),'elite');assert.equal(t.road.eliteReleaseYear,2025);assert.ok(t.road.estimated);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===t.road.physicalSku).length,1);assert.ok(matchesCatalog(catalog.byId.get(t.id).text,t.road.physicalSku));assert.equal(files.get('f1/sources.html').split('<li id="'+t.road.key+'">').length,2);assert.ok(files.get('f1/sources.html').includes(t.road.sources[0][1]));}
 assert.equal(list[0].road.open,undefined);assert.ok(list[1].road.open);assert.ok(ROAD_PAINT['elite-hwr94'].finishes[0].art===1);assert.ok(!/modulepreload[^>]*roadelite-(?:gt2evo|m6gt)\.js/.test(files.get('f1/index.html')));
});
test('five LODs and genuine M6GT rear hinge: rear wheels remain fixed to their hubs, no split triangles',()=>{for(const {road:r} of list){let prev=0;const {z0}=roadGeometry(r);for(let l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:12000));prev=m.i.length;let moving=0,fixedStack=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const d=m.v[i+2]-z0,flag=m.v[i+16];if(flag>=7){assert.equal(flag,7.5);assert.ok(d>2.77);moving++;}if(flag===0&&d>2.85&&d<3.55&&Math.abs(m.v[i])<.27&&m.v[i+1]>.55&&m.v[i+1]<.75&&m.v[i+6]>.42&&m.v[i+7]>.42)fixedStack++;}
 if(r.id===4005&&l===3){assert.ok(moving>1000&&fixedStack>120,String(moving)+' '+fixedStack);for(let i=0;i<m.i.length;i+=3){const f=j=>m.v[m.i[i+j]*STRIDE+16]===7.5;assert.ok(f(0)===f(1)&&f(1)===f(2));}}else assert.equal(moving,0);}
}});
test('HWR94 yellow lenses, white cage, red/black physical ADVAN scheme and raised tire branding',()=>{const m=buildRoadCar(list[0].road,3);let yellow=0,cage=0,letters=0;for(let i=0;i<m.v.length;i+=STRIDE){const f=m.v[i+16];if(Math.abs(m.v[i+6]-.89)<1e-5&&Math.abs(m.v[i+7]-.71)<1e-5)yellow++;if(f===0&&m.v[i+1]>.72&&m.v[i+6]>.86&&m.v[i+7]>.84&&m.v[i+8]>.77)cage++;if((f===1||f===2)&&Math.abs(m.v[i+6]-.86)<1e-5&&Math.abs(m.v[i+7]-.86)<1e-5)letters++;}assert.ok(yellow>100&&cage>70&&letters>150,String(yellow)+' '+cage+' '+letters);
});
