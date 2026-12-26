import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HUNDRED_CARS,HUNDRED_PAINT} from '../public/f1/src/road100-registry.js?v=5';
// Independent reference roster, not generated from the models under test.
const expected=[
 [2013,'20283',true],[2014,'20286',true],[2015,'22055',true],[2016,'22056',true],[2017,'23399',true],[2018,'23401',true],
 [2062,'26804',true],[2063,'26789',true],[2064,'26797',true],[2065,'26796',true],[2066,'26790',true],[2067,'24561',false],
 [2212,'54511',true],[2213,'54520',false],[2214,'54521',true],[2215,'54522',true],[2216,'54525',true],[2217,'54528',false],
 [2612,'M1677',false],[2613,'M1678',true],[2614,'M1679',true],[2615,'M1680',true],[2616,'M1681',false],[2617,'M1683',true]
];
test('100% batch three covers 24 researched physical editions and 19 genuine hoods',()=>{
 const ids=new Set(expected.map(r=>r[0])),cars=HUNDRED_CARS.filter(c=>ids.has(c.id)).sort((a,b)=>a.id-b.id);
 assert.deepEqual(cars.map(c=>[c.id,c.physicalSku,!!c.open]),expected);
 const m=JSON.parse(readFileSync(new URL('../docs/hw100-wave3.json',import.meta.url),'utf8'));
 assert.deepEqual(m.roster.map(r=>r.id),expected.map(r=>r[0]));const byId=new Map(cars.map(c=>[c.id,c]));
 for(const r of m.roster){const c=byId.get(r.id);assert.deepEqual([c.key,c.physicalSku,c.physicalEdition,c.hundredReleaseYear,c.year,!!c.open,HUNDRED_PAINT[c.key].finishes[0].name],[r.key,r.sku,r.edition,r.toyYear,r.vehicleYear,r.opens,r.originalFinish]);assert.equal(c.estimated,true);assert.ok(c.sources.length>=2);}
 assert.equal(new Set(HUNDRED_CARS.map(c=>c.physicalEdition)).size,HUNDRED_CARS.length);assert.ok(HUNDRED_CARS.length>=73);
 assert.equal(cars.filter(c=>c.open).length,19);
});
