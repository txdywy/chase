import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=59';
import {makeGarageCatalog,seriesOf,matchesCatalog} from '../public/f1/src/garage.js?v=61';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';import {site} from '../scripts/site.mjs';
const list=ROAD_TEAMS.filter(t=>[4004,4005].includes(t.id));await loadCars(list);
test('2025 physical Elite SKU identity and source anchors',()=>{assert.deepEqual(list.map(t=>t.road.physicalSku),['HWR94','HWG05']);assert.equal(new Set(ROAD_TEAMS.map(t=>t.id)).size,ROAD_TEAMS.length);
 const catalog=makeGarageCatalog(ROAD_TEAMS),files=site();for(const t of list){assert.equal(seriesOf(t),'elite');assert.equal(t.road.eliteReleaseYear,2025);assert.ok(t.road.estimated);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalSku===t.road.physicalSku).length,1);assert.ok(matchesCatalog(catalog.byId.get(t.id).text,t.road.physicalSku));assert.equal(files.get('f1/sources.html').split('<li id="'+t.road.key+'">').length,2);assert.ok(files.get('f1/sources.html').includes(t.road.sources[0][1]));}
 assert.equal(list[0].road.open,undefined);assert.ok(list[1].road.open);assert.ok(ROAD_PAINT['elite-hwr94'].finishes[0].art===1);assert.ok(!/modulepreload[^>]*roadelite-(?:gt2evo|m6gt)\.js/.test(files.get('f1/index.html')));
});
test('five LODs and genuine M6GT rear hinge: rear wheels remain fixed to their hubs, no split triangles',()=>{for(const {road:r} of list){let prev=0;const {z0}=roadGeometry(r);for(let l of [-1,0,1,2,3]){const m=buildRoadCar(r,l);assert.ok(m.v.every(Number.isFinite)&&m.i.every(i=>i<m.v.length/STRIDE));assert.ok(m.i.length>prev&&m.i.length/3<(l===3?80000:l===2?32000:12000));prev=m.i.length;let moving=0,fixedStack=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const d=m.v[i+2]-z0,flag=m.v[i+16];if(flag>=7){assert.equal(flag,7.5);assert.ok(d>2.77);moving++;}if(flag===0&&d>2.85&&d<3.55&&Math.abs(m.v[i])<.27&&m.v[i+1]>.55&&m.v[i+1]<.75&&m.v[i+6]>.42&&m.v[i+7]>.42)fixedStack++;}
 if(r.id===4005&&l===3){assert.ok(moving>1000&&fixedStack>120,String(moving)+' '+fixedStack);for(let i=0;i<m.i.length;i+=3){const f=j=>m.v[m.i[i+j]*STRIDE+16]===7.5;assert.ok(f(0)===f(1)&&f(1)===f(2));}}else assert.equal(moving,0);}
}});
test('HWR94 yellow lenses, white cage, red/black physical ADVAN scheme and raised tire branding',()=>{const m=buildRoadCar(list[0].road,3);let yellow=0,cage=0,letters=0;for(let i=0;i<m.v.length;i+=STRIDE){const f=m.v[i+16];if(Math.abs(m.v[i+6]-.89)<1e-5&&Math.abs(m.v[i+7]-.71)<1e-5)yellow++;if(f===0&&m.v[i+1]>.72&&m.v[i+6]>.86&&m.v[i+7]>.84&&m.v[i+8]>.77)cage++;if((f===1||f===2)&&Math.abs(m.v[i+6]-.86)<1e-5&&Math.abs(m.v[i+7]-.86)<1e-5)letters++;}assert.ok(yellow>100&&cage>70&&letters>150,String(yellow)+' '+cage+' '+letters);
});
// HWR94 photo-aligned shape guard: preserve the wheelbase and ceiling while
// correcting the fender crown, lower bumper overhang and one-piece Evo wing.
test('HWR94 physical profile: rounded front crown, compact wing and paired teardrop mirrors',()=>{
 const r=list[0].road,G=roadGeometry(r),m=buildRoadCar(r,3),P=[];for(let i=0;i<m.v.length;i+=STRIDE)P.push([m.v[i],m.v[i+1],m.v[i+2]-G.z0]);
 assert.equal(G.WB,2.34);assert.equal(G.S.front,.87);assert.ok(G.L>4.13&&G.L<4.21);
 const crown=P.filter(([x,y,d])=>d>.66&&d<1.02&&Math.abs(x)>.52&&Math.abs(x)<.82);
 assert.ok(Math.max(...crown.map(p=>p[1]))>.90,'raised 993 front fender');
 const wing=P.filter(([x,y,d])=>y>1.18&&d>3.5);assert.ok(wing.length>200);
 assert.ok(Math.max(...wing.map(p=>Math.abs(p[0])))<.65&&Math.max(...wing.map(p=>p[2]))<4.16,'compact, inset Evo wing');
 assert.ok(wing.some(([x,y,d])=>Math.abs(x)<.05&&y>1.24&&d>3.85),'connected transverse wing blade');
 for(const sign of [-1,1])assert.ok(P.filter(([x,y,d])=>sign*x>1.035&&y>.93&&d>1.5&&d<1.8).length>10,'independent sculpted mirror');
 assert.ok(Math.max(...P.map(p=>p[2]))<4.24&&Math.max(...P.map(p=>p[1]))<1.42,'bounded silhouette');
});
// Side daylight-opening landmarks digitized from the official HWR94 photo.
// Use actual glass vertices, never only parameter existence: the previous
// generic tall pane ended early and had a vertical B pillar.
test('HWR94 993 curved greenhouse: inset door glass and elongated round quarter light',()=>{
 const r=list[0].road,G=roadGeometry(r),m=buildRoadCar(r,3),P=[];
 for(let i=0;i<m.v.length;i+=STRIDE){const [x,y,z,nx]=m.v.slice(i,i+4);if(m.v[i+9]===5&&nx>.75&&x>.4&&y>.85)P.push([x,y,z-G.z0]);}
 const middle=P.filter(p=>p[2]>2.05&&p[2]<2.20),rear=P.filter(p=>p[2]>3.1&&p[2]<3.28),front=P.filter(p=>p[2]>1.59&&p[2]<1.70);
 assert.ok(middle.length>25&&Math.min(...middle.map(p=>p[1]))>.91&&Math.max(...middle.map(p=>p[1]))<1.26,'glass lies within shaped roof and sill');
 assert.ok(rear.length>20&&Math.max(...rear.map(p=>p[2]))>3.23&&Math.max(...rear.map(p=>p[1]))<1.07,'sweeping rear quarter');
 assert.ok(front.every(p=>p[1]<.97),'sloped, inset A-pillar rather than full pane');
 assert.ok(G.S.cabin.lean>.07&&G.S.cabin.roof>.58,'raked B pillar and wider rounded roof');
});
// The close die-cast mesh must be more than colored patches on one shell:
// the side glass is recessed, with independent rubber and painted trim that
// sit proud of the glass. Test material and geometry, not a texture flag.
test('HWR94 separate inset glass, curved rubber gasket and raised metal frame on both close LODs',()=>{
 const r=list[0].road,G=roadGeometry(r);
 for(const lod of [2,3]){const m=buildRoadCar(r,lod),glass=[],rubber=[],frame=[];
  for(let i=0;i<m.v.length;i+=STRIDE){const [x,y,z,nx]=m.v.slice(i,i+4),p=[x,y,z-G.z0];if(x<.45||y<.86||p[2]<1.45||p[2]>3.4)continue;
   if(m.v[i+9]===5&&nx>.65)glass.push(p);
   if(m.v[i+9]===7&&Math.abs(m.v[i+10]-.67)<1e-5&&Math.abs(m.v[i+11]-.02)<1e-5)rubber.push(p);
   if(m.v[i+9]===7&&Math.abs(m.v[i+10]-.29)<1e-5&&Math.abs(m.v[i+11]-.06)<1e-5)frame.push(p);
  }
  assert.ok(glass.length>100&&rubber.length>200&&frame.length>50,'three separate surface materials');
  const raised=glass.filter(p=>frame.some(q=>Math.abs(q[1]-p[1])<.021&&Math.abs(q[2]-p[2])<.024&&q[0]-p[0]>.009&&q[0]-p[0]<.045));
  assert.ok(raised.length>(lod===3?150:8),'real recessed glass below the raised frame, not a coplanar paint strip');
  assert.ok(frame.some(p=>p[2]<2)&&frame.some(p=>p[2]>3.2),'continuous front-to-rear window and gutter trim');
 }
});
// Actual rear-screen vertices are constrained independently of the side DLO.
// The physical 993 has a short slightly tapered backlight and visible painted
// roof/deck bridges. V3's generic screen extended over 0.86 m in model space.
test('HWR94 overhead-traced compact rear backlight and rounded C-pillar roof transition',()=>{
 const r=list[0].road,G=roadGeometry(r),m=buildRoadCar(r,3),rear=[];
 for(let i=0;i<m.v.length;i+=STRIDE){const [x,y,z,nx,ny]=m.v.slice(i,i+5),d=z-G.z0;if(m.v[i+9]===5&&ny>.25&&Math.abs(nx)<.68&&d>2.55)rear.push([x,y,d]);}
 assert.ok(rear.length>700,'independent curved rear glass');
 const ds=rear.map(p=>p[2]),xs=rear.map(p=>Math.abs(p[0]));
 assert.ok(Math.min(...ds)>2.82&&Math.min(...ds)<2.89&&Math.max(...ds)>3.40&&Math.max(...ds)<3.47,'compact glass with painted upper and lower bridges');
 assert.ok(Math.max(...ds)-Math.min(...ds)<.64&&Math.max(...xs)>.44&&Math.max(...xs)<.48,'photo-traced rear-glass length and width');
 const front=rear.filter(p=>p[2]>2.86&&p[2]<2.98),back=rear.filter(p=>p[2]>3.34&&p[2]<3.45);
 assert.ok(Math.max(...front.map(p=>Math.abs(p[0])))>Math.max(...back.map(p=>Math.abs(p[0])))+.02,'mild taper towards the rear deck');
});
// Physical HWR94 front/back assemblies: distinguish optical materials,
// projector centre vs yellow annulus, amber/clear inserts, and a real recess.
test('HWR94 independent multi-material optical assemblies and recessed fascia',()=>{
 const r=list[0].road,G=roadGeometry(r),m=buildRoadCar(r,3),front=[],rear=[];
 for(let i=0;i<m.v.length;i+=STRIDE){const [x,y,z]=m.v.slice(i,i+3),d=z-G.z0,p={x,y,d,r:m.v[i+6],g:m.v[i+7],b:m.v[i+8]};if(x>0&&d<.68)front.push(p);if(x>=0&&d>3.85)rear.push(p);}
 const rgb=(p,r,g,b)=>Math.abs(p.r-r)<1e-5&&Math.abs(p.g-g)<1e-5&&Math.abs(p.b-b)<1e-5;
 assert.ok(front.filter(p=>rgb(p,.89,.71,.035)).length>100,'gold lens annulus');
 assert.ok(front.filter(p=>rgb(p,.39,.30,.018)).length>40,'separate darker projector core');
 assert.ok(front.filter(p=>rgb(p,.98,.79,.16)).length>30,'raised reflector flutes');
 assert.ok(front.filter(p=>rgb(p,.68,.63,.48)).length>25&&front.filter(p=>rgb(p,.90,.39,.012)).length>25,'independent amber and clear bumper lenses');
 assert.ok(rear.filter(p=>rgb(p,.76,.68,.54)).length>10&&rear.filter(p=>rgb(p,.90,.39,.012)).length>25,'rear reverse and turn inserts');
 assert.ok(G.S.relief(.10,.30,1)<-.05&&G.S.relief(.42,.30,1)>-.008,'recess is in body geometry, not dark painted rectangle');
 assert.ok(G.S.relief(.2,.28,-1)<-.035&&G.S.relief(.60,.40,-1)<-.015,'separate air and lamp pockets');
});
// Close-up physical refinement still obeys the actual global release budgets:
// fixed castings <= 67k/45k, close <= 32k/22k, and real light material.
test('HWR94 global release mesh ceilings, real lamp material and documented casting length',()=>{
 const r=list[0].road;
 for(const lod of [3,2,1,0,-1]){
  const m=buildRoadCar(r,lod),kinds=new Set();
  for(let i=9;i<m.v.length;i+=STRIDE)kinds.add(m.v[i]);
  assert.ok(kinds.has(6),'real light material across all LODs');
  if(lod===3){assert.ok(m.i.length/3<=67000&&m.v.length/STRIDE<45000);
   let zmin=Infinity,zmax=-Infinity;for(let i=2;i<m.v.length;i+=STRIDE){zmin=Math.min(zmin,m.v[i]);zmax=Math.max(zmax,m.v[i]);}
   assert.ok(Math.abs(zmax-zmin-r.studioLength)<.06);
  }else if(lod===2)assert.ok(m.i.length/3<=32000&&m.v.length/STRIDE<=22000);
  else if(lod===1)assert.ok(m.i.length/3<12000);
 }
 assert.equal(r.studioLength,4.20);
});
test('HWR92 stock rear bumper bevel retains outward normals at every LOD',async()=>{
 const t=ROAD_TEAMS.find(t=>t.id===4003);await loadCars([t]);const r=t.road,G=roadGeometry(r);
 const {lin}=await import('../public/f1/src/mesh.js?v=5'),paint=lin(r.paint),top=Math.min(Math.max(.68,G.S.sill+.30),G.S.body.at(-1)[1]-.01);
 for(const l of [3,2,1,0,-1]){const {v}=buildRoadCar(r,l);let count=0;
  for(let k=0;k<v.length;k+=STRIDE){
   if(Math.abs(v[k])>.01||v[k+2]<G.z0+G.L-.16||v[k+1]<.265||v[k+1]>top||!paint.every((c,j)=>Math.abs(v[k+6+j]-c)<1e-5)||Math.abs(v[k+4])>.9)continue;
   assert.ok(v[k+5]>.5,'true outward rear bumper normals');count++;
  }assert.ok(count>0);
 }
});
test('HWG05 sculpted rear trim is actually outward winding, including moving clamshell',()=>{
 const r=list[1].road,G=roadGeometry(r),paint=lin(r.paint),top=Math.min(Math.max(.68,G.S.sill+.30),G.S.body.at(-1)[1]-.01);
 // orange physical release: the painted front-facing returns were generated
 // by a reversed rear trim grid. Check every selected centerline sample.
 for(const lod of [3,2,1,0,-1]){const {v}=buildRoadCar(r,lod);let total=0,moved=0;
  for(let k=0;k<v.length;k+=STRIDE){
   if(Math.abs(v[k])>.01||v[k+2]<G.z0+G.L-.16||v[k+1]<.265||v[k+1]>top||Math.abs(v[k+4])>.9)continue;
   if(!paint.every((c,j)=>Math.abs(v[k+6+j]-c)<1e-5))continue;
   assert.ok(v[k+5]>.5,'rear orange surface outward, including hinge trim');total++;if(v[k+16]===7.5)moved++;
  }assert.ok(total>0);if(lod===3)assert.ok(moved>0);
 }
});
