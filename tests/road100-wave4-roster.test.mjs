import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HUNDRED_CARS,HUNDRED_PAINT} from '../public/f1/src/road100-registry.js?v=1';
// Independent physical research roster (including motion evidence).
// Motor/axle/outer shell mechanisms with incomplete evidence remain noninteractive.
const expected=[
 [2019,'23787',false],[2020,'24053',false],[2021,'24559',true],[2022,'24560',true],[2023,'24060',true],[2024,'24887',true],
 [2068,'22052',true],[2069,'23400',true],[2070,'26787',false],[2071,'26788',true],[2072,'29705',true],[2073,'54656',true],
 [2218,'54519',true],[2219,'54523',false],[2220,'54529',true],[2221,'54530',false],[2222,'54532',false],[2223,'54534',true],
 [2618,'M1682',true],[2619,'M3684',true],[2620,'M3685',false],[2621,'M3686',false],[2622,'M3687',true],[2623,'M3699',true]
];
test('100% fourth independently verified 24 physical releases and 16 documented openings',()=>{
 const ids=new Set(expected.map(r=>r[0])),cars=HUNDRED_CARS.filter(c=>ids.has(c.id)).sort((a,b)=>a.id-b.id);
 assert.deepEqual(cars.map(c=>[c.id,c.physicalSku,!!c.open]),expected);
 const m=JSON.parse(readFileSync(new URL('../docs/hw100-wave4.json',import.meta.url),'utf8'));
 assert.deepEqual(m.roster.map(r=>r.id),expected.map(r=>r[0]));const byId=new Map(cars.map(c=>[c.id,c]));
 for(const r of m.roster){const c=byId.get(r.id);assert.deepEqual([c.key,c.physicalSku,c.physicalEdition,c.hundredReleaseYear,c.year,!!c.open,HUNDRED_PAINT[c.key].finishes[0].name],[r.key,r.sku,r.edition,r.toyYear,r.vehicleYear,r.opens,r.originalFinish]);assert.equal(c.estimated,true);assert.ok(c.sources.length>=2);}
 assert.equal(new Set(HUNDRED_CARS.map(c=>c.physicalEdition)).size,HUNDRED_CARS.length);assert.ok(HUNDRED_CARS.length>=97);
 assert.equal(cars.filter(c=>c.open).length,16);
});
