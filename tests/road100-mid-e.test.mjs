// Six physical 2002 originals, documented same-tool reuse and genuine distinct opens.
import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS} from '../public/f1/src/roadcar.js?v=45';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=31';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=50';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=43';
import {HUNDRED_ART} from '../public/f1/src/road100-registry.js?v=2';
import {wheels,shapes} from '../public/f1/src/road100-mid-e.js?v=1';
import {shapes as donors} from '../public/f1/src/road100-99-d.js?v=1';
import {K} from '../public/f1/src/car.js?v=7';import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const ts=ROAD_TEAMS.filter(t=>t.id>=2224&&t.id<=2229),get=id=>ts.find(t=>t.id===id).road;await loadCars(ts);assert.ok(carsReady(ts));
const same=(v,k,c)=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5);
test('six exact physical 2002 variants, five verified opens and two same-tool variants with independent paint',()=>{
 assert.deepEqual(ts.map(t=>[t.id,t.road.physicalSku]),[[2224,'54517'],[2225,'54531'],[2226,'54533'],[2227,'54535'],[2228,'54537'],[2229,'54538']]);
 assert.deepEqual(ts.filter(t=>t.road.open).map(t=>t.id),[2225,2226,2227,2228,2229]);assert.ok(get(2229).open.angle<0);
 assert.strictEqual(shapes[get(2225).key].body,donors['100-29705'].body);assert.strictEqual(shapes[get(2229).key].body,donors['100-cobra-54656'].body);
 assert.notEqual(get(2225).paint,ROAD_TEAMS.find(t=>t.id===2072).road.paint);assert.notEqual(get(2229).paint,ROAD_TEAMS.find(t=>t.id===2073).road.paint);
 for(const t of ts){const c=t.road;assert.equal(ROAD_PAINT[c.key].finishes[0].art,1);assert.ok(!ROAD_PAINT[c.key].finishes[1].art);assert.equal(typeof HUNDRED_ART[c.key][0],'function');assert.ok(c.sources.length>=4);}
});
test('thirty finite actual LOD meshes with true rigid hoods and no fictitious Firebird lamps',()=>{
 for(const t of ts){const c=t.road;for(let l=-1;l<=3;l++){
  const {v,i}=buildRoadCar(c,l);assert.ok(v.every(Number.isFinite));assert.ok(i.every(q=>q<v.length/STRIDE));
  let hinge=0,parts=[0,0];for(let k=0;k<v.length;k+=STRIDE){assert.ok(Math.abs(v[k+2])<c.dims.length,c.key+' unbounded body');assert.ok(Math.abs(Math.hypot(v[k+3],v[k+4],v[k+5])-1)<.003);if(v[k+16]>6.5)hinge++;const f=Math.floor(v[k+16]);if(f===1||f===2)parts[f-1]++;if(c.id===2226)assert.notEqual(v[k+9],K.LIGHT);}
  assert.ok(parts.every(n=>n>50));assert.equal(hinge>0,l===3&&!!c.open,c.key);
  if(l===3&&c.open)for(let n=0;n<i.length;n+=3){const flags=[i[n],i[n+1],i[n+2]].map(k=>v[k*STRIDE+16]>6.5);assert.ok(flags.every(x=>x===flags[0]),c.key+' rigid hinge triangles');}
 }}
});
const project=(tris,x,z)=>{let y=-Infinity;for(const [a,b,c] of tris){const d=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(Math.abs(d)<1e-10)continue;const X=x-a[0],Z=z-a[2],u=(X*(c[2]-a[2])-Z*(c[0]-a[0]))/d,w=((b[0]-a[0])*Z-(b[2]-a[2])*X)/d;if(u>=-1e-5&&w>=-1e-5&&u+w<=1.00001)y=Math.max(y,a[1]+u*(b[1]-a[1])+w*(c[1]-a[1]));}return y;};
test('54531 fixed blower through a true hood hole; 54535 and 54537 actual molded hoods and fenders',()=>{
 for(const id of [2225,2227,2228]){const c=get(id),{z0}=roadGeometry(c),{v,i}=buildRoadCar(c,3),paint=lin(c.paint),sheet=[];
  for(let n=0;n<i.length;n+=3){const ix=[i[n],i[n+1],i[n+2]].map(k=>k*STRIDE);if(ix.some(k=>v[k+16]<6.5||v[k+9]!==K.COLOR||!same(v,k,paint)||v[k+1]<.45))continue;sheet.push(ix.map(k=>[v[k],v[k+1],v[k+2]]));}
  assert.ok(sheet.length>400,c.key);
  for(const x of [-.10,0,.10])for(const d of [.86,.99,1.10]){const y=project(sheet,x,z0+d);if(id===2225)assert.equal(y,-Infinity,c.key+' actual opening');else assert.ok(y>.78,c.key+' intact hood');}
  for(const d of [.86,.99,1.10])assert.ok(project(sheet,.21,z0+d)>.75,c.key+' sides move');
  let fixed=0,moving=0,engine=0;for(let k=0;k<v.length;k+=STRIDE){let x=v[k],y=v[k+1],d=v[k+2]-z0;if(Math.abs(x)<.34&&d>.54&&d<1.39&&y>.4&&v[k+16]===0&&v[k+9]===K.METAL)engine++;if(Math.abs(x)>.16||d<.81||d>1.17||y<.93||!same(v,k,lin('#dededb')))continue;if(v[k+16]===0)fixed++;if(v[k+16]>6.5)moving++;}
  assert.ok(engine>50,c.key+' fixed mechanical motor');if(id===2225)assert.ok(fixed>50&&moving===0,c.key+' blower fixed');
 }
});
test('Pontiac 54533 actual rear-hinged full wing shell, fixed chromed motor, single central wheelie bar and glass',()=>{
 const c=get(2226),{z0,S}=roadGeometry(c),{v}=buildRoadCar(c,3);let wing=0,glass=0,engine=0,bar=0,body=0,wheel=0;
 for(let k=0;k<v.length;k+=STRIDE){const x=v[k],y=v[k+1],d=v[k+2]-z0,f=v[k+16],kind=v[k+9];if(f>6.5&&d>4.10&&y>1.21&&Math.abs(x)>.64)wing++;if(kind===K.GLASS){glass++;assert.equal(f,7.5);}if(f===0&&kind===K.METAL&&d>.68&&d<2.15&&Math.abs(x)<.45&&y>.42)engine++;
  if(f===0&&Math.abs(x)<.07&&d>S.length&&y<.29&&same(v,k,lin('#161719')))bar++;
  if(f>6.5&&kind===K.COLOR&&d<1.4&&Math.abs(x)>.70)body++;
  if(f===3){wheel++;assert.equal(v[k+13],0);}
 }
 assert.ok(wing>30&&glass>100&&engine>60&&bar>10&&body>100&&wheel>100,'physical full shell and fixed chassis');
});
test('54538 black open cockpit, white side pipes and single polished driver hoop',()=>{
 const c=get(2229),{z0}=roadGeometry(c),chrome=lin('#dededb'),white=lin('#f4f1eb');
 for(let l=-1;l<=3;l++){const {v}=buildRoadCar(c,l);let pipe=[0,0],hoop=[0,0];for(let k=0;k<v.length;k+=STRIDE){let x=v[k],y=v[k+1],z=v[k+2]-z0;if(v[k+16]!==0)continue;if(Math.abs(x)>.73&&y>.15&&y<.31&&z>1.10&&z<2.45&&same(v,k,white))pipe[+(x>0)]++;if(Math.abs(x)>.1&&y>1.04&&z>2.64&&z<2.78&&same(v,k,chrome))hoop[+(x>0)]++;}assert.ok(pipe.every(n=>n>30));assert.ok(hoop[0]>10&&hoop[1]===0);}
});
