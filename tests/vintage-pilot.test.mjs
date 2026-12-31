import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=53';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {makeGarageCatalog,seriesOf,matchesCatalog} from '../public/f1/src/garage.js?v=55';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>t.id>=6000&&t.id<=6001);await loadCars(list);
test('two original 1968 releases have distinct mold/country/physical edition identity, never RLC replicas',()=>{
 assert.deepEqual(list.map(t=>t.road.physicalSku),['6208','6206']);assert.equal(new Set(ROAD_TEAMS.map(t=>t.id)).size,ROAD_TEAMS.length);
 for(const {road:r} of list){assert.equal(r.vintageReleaseYear,1968);assert.equal(r.year,1967);assert.ok(!r.rlc&&r.estimated&&r.physicalPlainPaint&&r.open);assert.match(r.physicalEdition,/vintage-1968-620[68]-(?:us|hk)-/);assert.ok(r.sources.some(([_,u])=>u.includes('hwcgarage.com'))&&r.sources.some(([_,u])=>u.includes('onlineredlineguide.com')));assert.ok(!ROAD_PAINT[r.key].finishes[0].art);}
});
test('Vintage独立筛选, visible provenance, lazy geometry pack',()=>{const c=makeGarageCatalog(ROAD_TEAMS),files=site(),html=files.get('f1/index.html'),sources=files.get('f1/sources.html');
 for(const t of list){assert.equal(seriesOf(t),'vintage');assert.ok(matchesCatalog(c.byId.get(t.id).text,t.road.physicalSku));assert.equal(sources.split('<li id="'+t.road.key+'">').length,2);assert.ok(sources.includes(t.road.sources[0][1]));}
 assert.ok(!/modulepreload[^>]*roadvintage-1968\.js/.test(html));assert.ok(!files.get('f1/src/roadvintage-data.js').includes('https://'));
});
test('five finite mesh levels, redline rings, verified hood on studio only, no stretching across hinge',()=>{for(const {road} of list){const {z0}=roadGeometry(road);let prev=0;for(let l of [-1,0,1,2,3]){const m=buildRoadCar(road,l);assert.equal(m.v.length%STRIDE,0);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev);prev=m.i.length;let hinge=0,redline=0,engine=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const f=m.v[i+16],d=m.v[i+2]-z0;if(Math.floor(f)===7){assert.equal(f,7.5);assert.ok(d<1.59);hinge++;}if((Math.floor(f)===1||Math.floor(f)===2)&&m.v[i+6]>.56&&m.v[i+7]<.03&&m.v[i+8]<.035)redline++;if(f===0&&d>.39&&d<1.18&&Math.abs(m.v[i])<.5&&m.v[i+1]>.58&&m.v[i+1]<.9)engine++;}
 if(l>0)assert.ok(redline>40);else assert.equal(redline,0);if(l===3){assert.ok(hinge>500&&engine>100);for(let i=0;i<m.i.length;i+=3){const h=j=>m.v[m.i[i+j]*STRIDE+16]===7.5;assert.ok(h(0)===h(1)&&h(1)===h(2));}}else assert.equal(hinge,0);}
}});
test('physical US black roof, HK blue screen and authentic open side window cutouts',()=>{const [a,b]=list.map(t=>t.road);const g=roadGeometry(a),h=roadGeometry(b);assert.equal(g.S.cabin.paint,'#111113');assert.equal(h.S.cabin.glassTint,'#5798ad');assert.ok(g.S.cabin.sideOpen&&h.S.cabin.sideOpen);const m=buildRoadCar(b,3),col=lin('#5798ad');let tint=0;for(let i=0;i<m.v.length;i+=STRIDE)if(m.v[i+9]===5&&col.every((x,j)=>Math.abs(x-m.v[i+6+j])<1e-6))tint++;assert.ok(tint>200);});
test('6208 US has raised rear arches, paired framed tail lamps, round fuel cap and four side outlets',()=>{
 const car=list[0].road,{S,z0}=roadGeometry(car);
 assert.ok(S.arches[1][0]>S.arches[0][0]&&S.arches[1][1]>S.arches[0][1]);
 const zinc=lin('#b2b0a9'),red=lin('#ac302b');
 for(const lod of [2,3]){
  const {v}=buildRoadCar(car,lod),points=[];
  for(let i=0;i<v.length;i+=STRIDE)points.push([v[i],v[i+1],v[i+2]-z0,...v.slice(i+6,i+9)]);
  const painted=(p,c)=>c.every((x,k)=>Math.abs(p[k+3]-x)<.001);
  assert.ok(points.some(p=>p[2]>4.6&&Math.abs(p[0])<.075&&p[1]>.68&&painted(p,zinc)));
  for(const sign of [-1,1]){
   const tail=points.filter(p=>p[2]>4.54&&p[0]*sign>.25&&p[1]>.635);
   assert.ok(tail.some(p=>painted(p,zinc))&&tail.some(p=>painted(p,red)));
   for(let j=0;j<4;j++)assert.ok(points.some(p=>sign*p[0]>.98&&p[1]<.32&&Math.abs(p[2]-1.496-j*.079)<.031&&painted(p,zinc)));
  }
 }
});
test('6206 HK retains cast grille bosses, body-colour tail with six vertical inserts, and a raised fastback deck',()=>{
 const car=list[1].road,{S,z0}=roadGeometry(car),zinc=lin('#b2b0a9'),tail=lin('#741420');
 assert.ok(S.cabin.heel>.98&&S.cabin.quarter<3);
 for(const lod of [2,3]){
  const {v}=buildRoadCar(car,lod),points=[];
  for(let i=0;i<v.length;i+=STRIDE)points.push([v[i],v[i+1],v[i+2]-z0,...v.slice(i+6,i+9)]);
  const painted=(p,c)=>c.every((x,k)=>Math.abs(p[k+3]-x)<.001);
  for(const sign of [-1,1]){
   for(const x of [.463,.718])assert.ok(points.some(p=>Math.abs(sign*p[0]-x)<.012&&p[2]<.05&&Math.abs(p[1]-.65)<.025&&painted(p,zinc)));
   for(const x of [.564,.657,.75]){
    const lights=points.filter(p=>Math.abs(sign*p[0]-x)<.03&&p[2]>4.41&&painted(p,tail));
    assert.ok(lights.some(p=>p[1]<.66)&&lights.some(p=>p[1]>.78));
   }
  }
 }
});
