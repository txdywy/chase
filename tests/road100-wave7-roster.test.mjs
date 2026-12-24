import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HUNDRED_CARS,HUNDRED_PAINT} from '../public/f1/src/road100-registry.js?v=1';
const expected=[
 [2242,'53540',true],[2243,'53543',true],[2244,'53543',false],[2245,'53546',true],[2246,'53546',true],[2247,'54554',true],
 [2248,'54550',true],[2249,'54551',true],[2250,'54552',true],[2251,'54553',true],[2252,'57340',true],[2253,'19899',true],
 [2254,'56575',true],[2255,'56575',true],[2256,'56576',true],[2257,'56578',true],[2258,'56578',true],[2259,'56579',true],[2260,'56579',true],
 [2261,'56577',true],[2262,'56577',true],[2263,'56580',true],[2264,'56581',true],[2265,'56581',true]
];
test('100% seventh 24 source-verified physical editions, 23 movable-part recreations',()=>{
 const ids=new Set(expected.map(r=>r[0])),cars=HUNDRED_CARS.filter(c=>ids.has(c.id)).sort((a,b)=>a.id-b.id);
 assert.deepEqual(cars.map(c=>[c.id,c.physicalSku,!!c.open]),expected);
 const m=JSON.parse(readFileSync(new URL('../docs/hw100-wave7.json',import.meta.url),'utf8'));
 assert.deepEqual(m.roster.map(r=>r.id),expected.map(r=>r[0]));
 for(const r of m.roster){const c=cars.find(x=>x.id===r.id);assert.deepEqual([c.key,c.physicalSku,c.physicalEdition,c.hundredReleaseYear,c.year,!!c.open,HUNDRED_PAINT[c.key].finishes[0].name],[r.key,r.sku,r.edition,r.toyYear,r.vehicleYear,r.opens,r.originalFinish]);assert.equal(c.estimated,true);assert.ok(c.sources.length>=2);}
 assert.equal(new Set(HUNDRED_CARS.map(c=>c.physicalEdition)).size,HUNDRED_CARS.length);
 assert.ok(HUNDRED_CARS.length>=169);assert.equal(cars.filter(c=>c.open).length,23);
 // HCN / HWC catalog conflict refers to the same two Firebirds, not four.
 assert.deepEqual(cars.filter(c=>c.physicalSku==='56579').map(c=>c.physicalSkuAliases),[['56571'],['56571']]);
 assert.ok(HUNDRED_CARS.filter(c=>c.physicalSku==='56571').every(c=>/^100-56571-(magenta|yellow)$/.test(c.key)&&c.short.includes('1940 Ford Convertible')));
 assert.ok(!HUNDRED_CARS.some(c=>c.physicalSku==='53540'&&c.key!=='100-53540-bizarro')); // six-wheel carrier held gallery-only
});
