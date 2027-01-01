// (the bodies redrawn since are checked in vintage-redline.test.mjs)
import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=55';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=57';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6012);await loadCars([t]);const r=t.road;
test('original 1968 US purple Deora, red-orange and yellow factory surfboards; no fabricated hinge',()=>{
 assert.equal(r.physicalSku,'6210');assert.equal(r.vintageReleaseYear,1968);assert.equal(seriesOf(t),'vintage');assert.ok(!r.open&&r.physicalPlainPaint&&r.physicalEdition.includes('original-us-boards'));assert.equal(r.tyres.front,r.tyres.rear);
 assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6210'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));
});
