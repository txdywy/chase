// (the bodies redrawn since are checked in vintage-redline.test.mjs)
import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry}from'./road100-production-modules.mjs';
import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=59';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=61';import{site}from'../scripts/site.mjs';
const t=ROAD_TEAMS.find(t=>t.id===6011);await loadCars([t]);const r=t.road,G=roadGeometry(r);
test('documented original green US 6214 independent of later RLC; real paper livery and tail hinge',()=>{
 assert.equal(r.physicalSku,'6214');assert.equal(r.vintageReleaseYear,1968);assert.equal(seriesOf(t),'vintage');assert.equal(r.open.view,2);assert.ok(r.physicalVectorLivery&&G.S.rhd&&r.physicalEdition.includes('early-opening-hatch'));
 assert.equal(ROAD_TEAMS.filter(q=>q.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(makeGarageCatalog(ROAD_TEAMS).byId.get(t.id).text,'6214'));assert.equal(site().get('f1/sources.html').split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));
});
