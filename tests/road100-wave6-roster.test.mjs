import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HUNDRED_CARS,HUNDRED_PAINT} from '../public/f1/src/road100-registry.js?v=5';
// Independent research roster: four physical sets and 2002/03 black-box cars.
const expected=[
 [2031,'17632',false],[2032,'17632',false],[2033,'17632',false],[2034,'17632',false],
 [2035,'19025',false],[2036,'19025',true],
 [2080,'24553',true],[2081,'24553',false],[2082,'26266',true],[2083,'26266',true],
 [2084,'22053',true],[2085,'22053',true],
 [2230,'54507',false],[2231,'54539',true],[2232,'54540',true],[2233,'54541',true],
 [2234,'54542',true],[2235,'54543',true],[2236,'54544',false],[2237,'54545',false],
 [2238,'54546',true],[2239,'54547',true],[2240,'54548',true],[2241,'54549',true]
];
test('100% sixth independently verified 24 physical editions and 15 documented openings',()=>{
 const ids=new Set(expected.map(r=>r[0])),cars=HUNDRED_CARS.filter(c=>ids.has(c.id)).sort((a,b)=>a.id-b.id);
 assert.deepEqual(cars.map(c=>[c.id,c.physicalSku,!!c.open]),expected);
 const m=JSON.parse(readFileSync(new URL('../docs/hw100-wave6.json',import.meta.url),'utf8'));
 assert.deepEqual(m.roster.map(r=>r.id),expected.map(r=>r[0]));
 const byId=new Map(cars.map(c=>[c.id,c]));
 for(const r of m.roster){const c=byId.get(r.id);assert.deepEqual([c.key,c.physicalSku,c.physicalEdition,c.hundredReleaseYear,c.year,!!c.open,HUNDRED_PAINT[c.key].finishes[0].name],[r.key,r.sku,r.edition,r.toyYear,r.vehicleYear,r.opens,r.originalFinish]);assert.equal(c.estimated,true);assert.ok(c.sources.length>=2);}
 assert.equal(new Set(HUNDRED_CARS.map(c=>c.physicalEdition)).size,HUNDRED_CARS.length);
 assert.ok(HUNDRED_CARS.length>=145);
 assert.equal(cars.filter(c=>c.open).length,15);
 assert.equal(HUNDRED_CARS.find(c=>c.id===2629).physicalSku,'M3696');
 assert.ok(HUNDRED_CARS.find(c=>c.id===2629).open);
 assert.ok(!HUNDRED_CARS.some(c=>c.physicalSku==='54527'));
});
