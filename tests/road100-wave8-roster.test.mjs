import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HUNDRED_CARS,HUNDRED_PAINT} from '../public/f1/src/road100-registry.js?v=3';
const expected=[
 [2266,'56567',false],[2267,'56567',false],[2268,'56568',false],[2269,'56568',false],[2270,'56569',false],[2271,'56569',false],[2272,'56570',true],
 [2273,'56571',true],[2274,'56571',true],[2275,'56572',false],[2276,'56572',false],[2277,'56573',false],[2278,'56573',false],[2279,'56574',true],[2280,'56574',true],
 [2281,'56582',true],[2282,'56582',true],[2283,'56583',false],[2284,'56583',false],[2285,'56584',true],[2286,'56584',true],[2287,'56585',false],[2288,'56585',false],[2289,'56586',true],[2290,'56586',true]];
test('100% eighth 25 source-verified independent editions, 11 documented mobile parts',()=>{
 const ids=new Set(expected.map(x=>x[0])),cars=HUNDRED_CARS.filter(c=>ids.has(c.id)).sort((a,b)=>a.id-b.id);
 assert.deepEqual(cars.map(c=>[c.id,c.physicalSku,!!c.open]),expected);
 const m=JSON.parse(readFileSync(new URL('../docs/hw100-wave8.json',import.meta.url),'utf8'));
 assert.deepEqual(m.roster.map(r=>r.id),expected.map(x=>x[0]));
 for(const r of m.roster){const c=cars.find(x=>x.id===r.id);assert.deepEqual([c.key,c.physicalSku,c.physicalEdition,c.hundredReleaseYear,c.year,!!c.open,HUNDRED_PAINT[c.key].finishes[0].name],[r.key,r.sku,r.edition,r.toyYear,r.vehicleYear,r.opens,r.originalFinish]);assert.equal(c.estimated,true);assert.ok(c.sources.length>=3);}
 assert.equal(new Set(HUNDRED_CARS.map(c=>c.physicalEdition)).size,HUNDRED_CARS.length);assert.ok(HUNDRED_CARS.length>=194);assert.equal(cars.filter(c=>c.open).length,11);
});
