import test from 'node:test';import assert from 'node:assert/strict';
import {ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar} from './road100-production-modules.mjs';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=53';import {STRIDE} from '../public/f1/src/mesh.js?v=5';
const list=ROAD_TEAMS.filter(t=>[4002,4003].includes(t.id));await loadCars(list);
test('two distinct official Elite 64 models; alternate Stagea config is one SKU',()=>{assert.deepEqual(list.map(t=>t.road.physicalSku),['HGW13','HWR92']);assert.equal(ROAD_TEAMS.filter(t=>t.road.physicalSku==='HWR92').length,1);assert.equal(ROAD_PAINT['elite-hwr92'].finishes.filter(f=>f.configuration==='r34').length,1);for(let t of list)assert.equal(t.road.physicalAdjustment,'removable-front-clip');});
test('physical removable upper front panels, no invented hinge, wheels and frame remain fixed',()=>{for(const {road} of list)for(let lod of [-1,0,1,2,3]){const {v,i}=buildRoadCar(road,lod);assert.ok(v.every(Number.isFinite));assert.equal(v.length%STRIDE,0);assert.equal(i.length%3,0);assert.ok(i.length/3<(lod===3?80000:lod===2?32000:12000));let clip=0;for(let j=0;j<i.length;j+=3){let f=[i[j],i[j+1],i[j+2]].map(k=>v[k*STRIDE+16]);if(f.some(x=>x===23.5)){assert.ok(f.every(x=>x===23.5));clip++;}}if(lod===3)assert.ok(clip>500);else assert.equal(clip,0);}});
test('different real R34 front, wheels and roof box without changing SKU, wheelbase or race metadata',()=>{const c=list[1].road,conf={...c,physicalConfiguration:'r34'};for(const k of ['WB','rF','rR','zf','zr','L','H'])assert.equal(roadGeometry(c)[k],roadGeometry(conf)[k]);for(let l of [-1,0,1,2,3]){const a=buildRoadCar(c,l),b=buildRoadCar(conf,l);assert.ok(b.v.every(Number.isFinite));assert.ok(b.i.length/3<(l===3?80000:l===2?32000:12000));assert.notDeepEqual(a.v,b.v);const heights=m=>{let h=0;for(let i=1;i<m.v.length;i+=STRIDE)h=Math.max(h,m.v[i]);return h;};assert.ok(heights(b)>heights(a)+.18,'roof box');}});
test('HWR92 registered three side window apertures and distinct real optical and roof components',()=>{
 const r=list[1].road,G=roadGeometry(r);for(const config of ['stock','r34']){
  const m=buildRoadCar({...r,physicalConfiguration:config},3),v=m.v,panes=[0,0,0];let rubber=0,enamel=0,reflector=0,rearAmber=0,rail=0;
  const rgb=(i,c)=>c.every((n,j)=>Math.abs(v[i+6+j]-n)<1e-5);
  for(let i=0;i<v.length;i+=STRIDE){const [x,y,z,nx]=v.slice(i,i+4),d=z-G.z0;
   if(x>.35&&nx>.65&&y>.93&&v[i+9]===5)panes[d<2.54?0:d<3.52?1:2]++;
   if(x>.35&&y>.9&&d>1.7&&d<4.4&&v[i+9]===7){if(Math.abs(v[i+10]-.67)<1e-5)rubber++;if(Math.abs(v[i+10]-.29)<1e-5)enamel++;}
   if(d<.6&&rgb(i,config==='stock'?[.34,.36,.37]:[.34,.37,.38]))reflector++;
   if(d>4.5&&rgb(i,[.73,.11,.025]))rearAmber++;
   if(y>1.51&&d>2.25&&d<4.10&&Math.abs(x)>.42&&Math.abs(x)<.55)rail++;
  }
  assert.ok(panes.every(n=>n>60),'three physical glass regions '+panes);
  assert.ok(rubber>180&&enamel>200,'independent window material surfaces');
  assert.ok(reflector>40&&rearAmber>30&&rail>80,'layered optical components and raised rack');
  assert.ok(G.S.relief(.1,.67,1)<-.04&&G.S.relief(.2,.30,-1)<-.03,'rear license and radiator recessed into body');
 }
});
test('HGW13 photo-registered short nose, recessed fastback glazing, six red lamps and genuine wing/diffuser',async()=>{
 const r=list[0].road,G=roadGeometry(r),m=buildRoadCar(r,3),v=m.v,panes=[0,0];let chrome=0,rubber=0,red=0,light=0,diff=0,wing=0;
 assert.equal(G.WB,2.743);assert.equal(G.S.front,.80);assert.equal(G.L,4.56);
 for(let i=0;i<v.length;i+=STRIDE){const [x,y,z,nx]=v.slice(i,i+4),d=z-G.z0,c=(r,g,b)=>[r,g,b].every((n,j)=>Math.abs(v[i+6+j]-n)<1e-5);
  if(x>.3&&nx>.65&&y>.86&&v[i+9]===5&&d>1.74&&d<3.1)panes[d<2.79?0:1]++;
  if(x>.35&&y>.85&&d>1.7&&d<3.1&&v[i+9]===7&&Math.abs(v[i+10]-.67)<1e-5)rubber++;
  if(x>.35&&y>.85&&d>1.7&&d<3.1&&v[i+9]===4&&Math.abs(v[i+10]-.1)<1e-5)chrome++;
  if(d>4.45&&c(.80,.028,.02))red++;
  if(d<.3&&c(.8,.83,.86))light++;
  if(d>4.20&&y<.42&&v[i+6]<.06&&v[i+7]<.06)diff++;
  if(d>4.65&&y>1.1&&v[i+6]<.06)wing++;
 }
 assert.ok(panes.every(n=>n>60)&&chrome>200&&rubber>200,'independent door/quarter glass, silver frame, matte rubber');
 assert.ok(red>120&&light>70&&diff>200&&wing>100,'physical red optics, clear lamps, black diffuser and overhanging wing');
 assert.ok(G.S.relief(.16,.56,-1)<-.05&&G.S.relief(.16,.57,1)<-.03,'actual front and tail fascia recess');
 const {nftStudioFit}=await import('../public/f1/src/view.js');assert.ok(nftStudioFit(r,2).back>=1.1&&nftStudioFit(r,2).shift>0,'long rear wing fits studio at side');
});
