import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HUNDRED_CARS,HUNDRED_PAINT} from '../public/f1/src/road100-registry.js?v=1';
// Independent physical research roster (including motion evidence).
// Motor/axle/outer shell mechanisms with incomplete evidence remain noninteractive.
const expected=[[2025,"19028",true],
 [2026,"19028",true],
 [2027,"20440",true],
 [2028,"20440",true],
 [2029,"19033",false],
 [2030,"19033",true],
 [2074,"20280",true],
 [2075,"20280",true],
 [2076,"22051",true],
 [2077,"22051",true],
 [2078,"26791",true],
 [2079,"26791",true],
 [2224,"54517",false],
 [2225,"54531",true],
 [2226,"54533",true],
 [2227,"54535",true],
 [2228,"54537",true],
 [2229,"54538",true],
 [2624,"M3689",true],
 [2625,"M3690",true],
 [2626,"M3264",true],
 [2627,"M3264",true],
 [2628,"M3696",true],
 [2629,"M3696",false]];
test('100% fifth independently verified 24 physical releases and 21 documented openings',()=>{
 const ids=new Set(expected.map(r=>r[0])),cars=HUNDRED_CARS.filter(c=>ids.has(c.id)).sort((a,b)=>a.id-b.id);
 assert.deepEqual(cars.map(c=>[c.id,c.physicalSku,!!c.open]),expected);
 const m=JSON.parse(readFileSync(new URL('../docs/hw100-wave5.json',import.meta.url),'utf8'));
 assert.deepEqual(m.roster.map(r=>r.id),expected.map(r=>r[0]));const byId=new Map(cars.map(c=>[c.id,c]));
 for(const r of m.roster){const c=byId.get(r.id);assert.deepEqual([c.key,c.physicalSku,c.physicalEdition,c.hundredReleaseYear,c.year,!!c.open,HUNDRED_PAINT[c.key].finishes[0].name],[r.key,r.sku,r.edition,r.toyYear,r.vehicleYear,r.opens,r.originalFinish]);assert.equal(c.estimated,true);assert.ok(c.sources.length>=2);}
 assert.equal(new Set(HUNDRED_CARS.map(c=>c.physicalEdition)).size,HUNDRED_CARS.length);assert.ok(HUNDRED_CARS.length>=121);
 assert.equal(cars.filter(c=>c.open).length,21);
});
