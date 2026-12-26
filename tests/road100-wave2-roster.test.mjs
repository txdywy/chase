// Frozen independently researched physical edition roster for batch two.
// Deliberately literal SKU/ID/opening evidence, not generated from data under test.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HUNDRED_CARS,HUNDRED_PAINT} from '../public/f1/src/road100-registry.js?v=5';
const expected=[
 [2006,'16452',false],[2007,'16452',true],[2008,'17824',true],
 [2009,'16742',true],[2010,'16742',true],[2011,'18076',false],[2012,'14641',false],
 [2056,'22320',false],[2057,'22320',true],[2058,'22320',true],
 [2059,'21694',true],[2060,'21694',true],[2061,'20795',true],
 [2206,'54513',true],[2207,'54515',true],[2208,'54518',true],[2209,'54524',true],[2210,'54526',false],[2211,'54536',false],
 [2606,'H2984',true],[2607,'J0409',false],[2608,'J2815',false],[2609,'J2816',false],[2610,'J2820',true],[2611,'G7407',false]
];
test('100% batch two covers exactly 25 researched physical editions, including distinct set members',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../docs/hw100-wave2.json',import.meta.url),'utf8'));
 const ids=new Set(expected.map(r=>r[0])),cars=HUNDRED_CARS.filter(c=>ids.has(c.id)).sort((a,b)=>a.id-b.id);
 assert.deepEqual(cars.map(c=>[c.id,c.physicalSku,!!c.open]),expected);
 assert.deepEqual(manifest.roster.map(r=>r.id),expected.map(r=>r[0]));
 const byId=new Map(cars.map(c=>[c.id,c]));
 for(const r of manifest.roster){const c=byId.get(r.id);assert.deepEqual([c.key,c.physicalSku,c.physicalEdition,c.hundredReleaseYear,c.year,!!c.open,HUNDRED_PAINT[c.key].finishes[0].name],[r.key,r.sku,r.edition,r.toyYear,r.vehicleYear,r.opens,r.originalFinish]);assert.equal(c.estimated,true);assert.ok(c.sources.length>=2);}
 assert.equal(new Set(HUNDRED_CARS.map(c=>c.id)).size,HUNDRED_CARS.length);
 assert.equal(new Set(HUNDRED_CARS.map(c=>c.physicalEdition)).size,HUNDRED_CARS.length);
 assert.ok(HUNDRED_CARS.length>=49);
});
