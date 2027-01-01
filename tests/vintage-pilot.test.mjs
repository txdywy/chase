// (the bodies redrawn since are checked in vintage-redline.test.mjs)
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=58';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {makeGarageCatalog,seriesOf,matchesCatalog} from '../public/f1/src/garage.js?v=60';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>t.id>=6000&&t.id<=6001);await loadCars(list);
test('two original 1968 releases have distinct mold/country/physical edition identity, never RLC replicas',()=>{
 assert.deepEqual(list.map(t=>t.road.physicalSku),['6208','6206']);assert.equal(new Set(ROAD_TEAMS.map(t=>t.id)).size,ROAD_TEAMS.length);
 for(const {road:r} of list){assert.equal(r.vintageReleaseYear,1968);assert.equal(r.year,1967);assert.ok(!r.rlc&&r.estimated&&r.physicalPlainPaint&&r.open);assert.match(r.physicalEdition,/vintage-1968-620[68]-(?:us|hk)-/);assert.ok(r.sources.some(([_,u])=>u.includes('hwcgarage.com'))&&r.sources.some(([_,u])=>u.includes('onlineredlineguide.com')));assert.ok(!ROAD_PAINT[r.key].finishes[0].art);}
});
test('Vintage独立筛选, visible provenance, lazy geometry pack',()=>{const c=makeGarageCatalog(ROAD_TEAMS),files=site(),html=files.get('f1/index.html'),sources=files.get('f1/sources.html');
 for(const t of list){assert.equal(seriesOf(t),'vintage');assert.ok(matchesCatalog(c.byId.get(t.id).text,t.road.physicalSku));assert.equal(sources.split('<li id="'+t.road.key+'">').length,2);assert.ok(sources.includes(t.road.sources[0][1]));}
 assert.ok(!/modulepreload[^>]*roadvintage-1968\.js/.test(html));assert.ok(!files.get('f1/src/roadvintage-data.js').includes('https://'));
});
test('physical US black roof, HK blue screen and authentic open side window cutouts',()=>{const [a,b]=list.map(t=>t.road);const g=roadGeometry(a),h=roadGeometry(b);assert.equal(g.S.cabin.paint,'#111113');assert.equal(h.S.cabin.glassTint,'#5798ad');assert.ok(g.S.cabin.sideOpen&&h.S.cabin.sideOpen);const m=buildRoadCar(b,3),col=lin('#5798ad');let tint=0;for(let i=0;i<m.v.length;i+=STRIDE)if(m.v[i+9]===5&&col.every((x,j)=>Math.abs(x-m.v[i+6+j])<1e-6))tint++;assert.ok(tint>200);});
