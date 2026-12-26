// Six exact 2008 physical releases; separate shared-package members and audited same-tool reuse.
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=51';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=37';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=56';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=49';
import {HUNDRED_ART} from '../public/f1/src/road100-registry.js?v=5';
import {wheels,shapes} from '../public/f1/src/road100-late-e.js?v=1';
import {shapes as boss} from '../public/f1/src/road100-early-d.js?v=1';
import {shapes as cam} from '../public/f1/src/road100-late-d.js?v=1';
import {shapes as chevy} from '../public/f1/src/road100-99-d.js?v=1';
import {K} from '../public/f1/src/car.js?v=7';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const ts=ROAD_TEAMS.filter(t=>t.id>=2624&&t.id<=2629),get=id=>ts.find(t=>t.id===id).road;await loadCars(ts);assert.ok(carsReady(ts));
const same=(v,k,c)=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5);
test('six separate physical releases, two shared SKUs and independent original finishes',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku]),[[2624,'M3689'],[2625,'M3690'],[2626,'M3264'],[2627,'M3264'],[2628,'M3696'],[2629,'M3696']]);
 assert.equal(new Set(ts.map(t=>t.road.physicalEdition)).size,6);
 assert.deepEqual(ts.filter(t=>t.road.open).map(t=>t.id),[2624,2625,2626,2627,2628,2629]);assert.ok(get(2626).open.angle<0);
 for(const id of [2624,2627])assert.strictEqual(shapes[get(id).key].body,boss['100-24887'].body);
 assert.strictEqual(shapes[get(2626).key].body,cam['100-m3699'].body);assert.strictEqual(shapes[get(2628).key].body,chevy['100-29705'].body);
 for(const t of ts){const c=t.road;assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);assert.ok(!ROAD_PAINT[c.key].finishes[1].art);assert.equal(typeof HUNDRED_ART[c.key][0],'function');assert.ok(c.sources.length>=4);assert.ok(ROAD_PAINT[c.key].finishes.every(f=>f.name.includes(c.physicalSku)));}
});
test('thirty finite actual LOD meshes; six authentic moving hoods including stock 75mm Nomad',()=>{
 for(const t of ts){const c=t.road;for(let l=-1;l<=3;l++){
  const {v,i}=buildRoadCar(c,l);assert.ok(v.every(Number.isFinite));assert.ok(i.every(q=>q<v.length/STRIDE));let hinge=0,parts=[0,0];
  for(let k=0;k<v.length;k+=STRIDE){assert.ok(Math.abs(v[k+2])<c.dims.length,c.key+' unbounded body');assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);const f=Math.floor(v[k+16]);if(f===1||f===2)parts[f-1]++;if(v[k+16]>6.5)hinge++;}
  assert.ok(parts.every(n=>n>50));assert.equal(hinge>0,l===3&&!!c.open,c.key);
  if(l===3&&c.open)for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),c.key+' rigid hinge triangles');}
 }}
});
const project=(tris,x,z)=>{let y=-Infinity;for(const [a,b,c] of tris){const d=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(Math.abs(d)<1e-10)continue;const X=x-a[0],Z=z-a[2],u=(X*(c[2]-a[2])-Z*(c[0]-a[0]))/d,w=((b[0]-a[0])*Z-(b[2]-a[2])*X)/d;if(u>=-1e-5&&w>=-1e-5&&u+w<=1.00001)y=Math.max(y,a[1]+u*(b[1]-a[1])+w*(c[1]-a[1]));}return y;};
test('real fixed blower cutouts for both drag castings and intact full hoods for red/white Boss and 52',()=>{
 for(const id of [2624,2625,2626,2627,2628]){const c=get(id),{z0}=roadGeometry(c),{v,i}=buildRoadCar(c,3),paint=lin(c.paint),sheet=[];
  for(let n=0;n<i.length;n+=3){const ix=[i[n],i[n+1],i[n+2]].map(k=>k*STRIDE);if(ix.some(k=>v[k+16]<6.5||v[k+9]!==K.COLOR||!same(v,k,paint)||v[k+1]<.45))continue;sheet.push(ix.map(k=>[v[k],v[k+1],v[k+2]]));}
  assert.ok(sheet.length>400,c.key);const hole=[2626,2628].includes(id);
  for(const x of [-.10,0,.10])for(const d of [.86,.99,1.10]){const y=project(sheet,x,z0+d);if(hole)assert.equal(y,-Infinity,c.key+' actual cutout');else assert.ok(y>.72,c.key+' full hood');}
  for(const d of [.86,.99,1.10])assert.ok(project(sheet,.21,z0+d)>.70,c.key+' sides move');
  let fixed=0,moving=0,engine=0;for(let k=0;k<v.length;k+=STRIDE){let x=v[k],y=v[k+1],d=v[k+2]-z0;if(Math.abs(x)<.34&&d>.54&&d<1.39&&y>.4&&v[k+16]===0&&v[k+9]===K.METAL)engine++;if(Math.abs(x)>.16||d<.81||d>1.17||y<.93||!same(v,k,lin('#dededb')))continue;if(v[k+16]===0)fixed++;if(v[k+16]>6.5)moving++;}
  assert.ok(engine>50,c.key+' fixed mechanical motor');if(hole)assert.ok(fixed>50&&moving===0,c.key+' blower fixed');
 }
});
test('blue Camaro red roll cage is fixed behind windshield, not moving with front hood',()=>{
 const c=get(2626),{z0}=roadGeometry(c),p=lin('#c83123'),{v}=buildRoadCar(c,3);let red=0;
 for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d=v[k+2]-z0;if(Math.abs(x)<.51&&y>.55&&d>2.51&&d<3.32&&same(v,k,p)){red++;assert.equal(v[k+16],0);}}
 assert.ok(red>100);assert.equal(wheels[c.key].count,16);
});
test('white roof of the stock Nomad comes with its artwork; its long glass is fixed',()=>{
 const c=get(2629),{z0}=roadGeometry(c),{v}=buildRoadCar(c,3);let glass=0;for(let k=0;k<v.length;k+=STRIDE){const d=v[k+2]-z0,kind=v[k+9];if(d>3.05&&kind===K.GLASS)glass++;if(d>1.7)assert.ok(v[k+16]<6.5);}
 const roofs=[];const api={c:{createLinearGradient:()=>({addColorStop(){}})},X:x=>x,Y:y=>y,sides:f=>{f(1);f(-1);},both:f=>f(),tail:f=>f(),fill(){},line(){},word(){},disc(){},top:f=>{api.fill=(col,...p)=>roofs.push([col,p]);f();}};
 HUNDRED_ART[c.key][0](api);assert.ok(roofs.length&&/^#f/.test(roofs[0][0])&&glass>100);
});
