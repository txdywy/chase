import test from 'node:test';
import assert from 'node:assert/strict';
import {roadTeam} from '../public/f1/src/roadcar.js?v=60';
import {loadCars} from '../public/f1/src/roadload.js?v=46';
import {roadGeometry,buildRoadCar} from '../public/f1/src/roadmodels.js?v=65';
import {K} from '../public/f1/src/car.js?v=7';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=58';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const midBTeams=[2206,2207,2208,2209,2210,2211].map(roadTeam);
await loadCars(midBTeams);

test('100% mid B: actual fixed bright trim clears wheel openings at all five LODs',()=>{
 for(const t of midBTeams){const c=t.road,G=roadGeometry(c);if(c.id===2211)continue; // (redrawn without wheel openings: its wheels stand clear of the body)
  for(let lod=-1;lod<=3;lod++){
   const {v,i}=buildRoadCar(c,lod);let candidates=0,bad=0,totalChrome=0;
   for(let j=0;j<i.length;j+=3){
    const q=[i[j]*STRIDE,i[j+1]*STRIDE,i[j+2]*STRIDE];
    if(!q.every(k=>v[k+16]===0&&v[k+9]===K.METAL&&Math.abs(v[k+10]-.1)<1e-5))continue;
    totalChrome++;
    for(const [pos,r,track,w,ax] of [[G.zf,G.rF,G.trackF,G.wF,0],[G.zr,G.rR,G.trackR,G.wR,1]]){
     const arch=G.S.arches?.[ax],radius=arch?arch[0]:r,centre=arch?r+arch[1]:r;
     // Low skirt openings (bus and Cadillac) are smaller than the complete
     // tyre silhouette. Test the actual visible opening, not paint on the skirt.
     if(!q.every(k=>Math.abs(v[k])>=track/2+w/2-.018&&Math.abs(v[k+2]-pos)<r+.12&&v[k+1]<r*2+.02&&v[k+1]>.13))continue;
     candidates++;
     const p=q.map(k=>Array.from(v.slice(k,k+3)));
     for(let a=0;a<=12;a++)for(let b=0;b<=12-a;b++){
      const [x,y,z]=p[0].map((x,k)=>x+(p[1][k]-x)*a/12+(p[2][k]-x)*b/12);
      if(Math.hypot(y-centre,z-pos)<radius-.012){bad++;a=13;break;}
     }
    }
   }
   assert.ok(totalChrome>4,c.key+' LOD'+lod+' retains genuine fixed bright detail');
   assert.equal(bad,0,c.key+' LOD'+lod+' chrome on wheel opening');
  }
 }
});
test('100% mid B: physical movements, intact lower chassis and Mantaray asymmetric cockpit',()=>{
 const bus=roadTeam(2206).road,G=roadGeometry(bus);
 assert.ok(bus.open.angle>1.4,'rear-hinged upper shell lifts toward vertical');
 const atlas=ROAD_PAINT[bus.key].atlas;assert.ok(bus.dims.height*atlas.y/(2*atlas.half)<.238,'entire tall body fits side atlas without clamped vertical streaks');
 assert.ok(bus.open.shot.R>12&&bus.open.shot.y>2.3,'raised shell requires a whole-car opening shot');
 for(const lod of [-1,0,1,2,3]){
  const {v,i}=buildRoadCar(bus,lod);const roof=[],interiorA=[],interiorB=[],hinges=[];
  for(const index of new Set(i)){const k=index*STRIDE;
   const [x,y,z]=v.slice(k,k+3),d=z-G.z0,moving=v[k+16]>6;
   if(moving)hinges.push([v[k+13],v[k+14],v[k+15],d,y]);
   if(y>1.65&&d>.50&&d<3.85&&v[k+9]===K.COLOR)roof.push(moving);
   if(!moving&&v[k+9]===K.METAL&&Math.abs(x)<.49&&d>3.35&&d<4.04&&y>.39&&y<.85)interiorA.push(d);
   if(!moving&&v[k+9]===K.COLOR&&Math.abs(x)<.65&&d>.65&&d<1.40&&y>.68&&y<1.06)interiorB.push(d);
  }
  assert.ok(roof.length>12);
  if(lod===3){
   assert.ok(roof.every(Boolean),'entire cap lifts with the upper shell');
   assert.ok(hinges.length>4000);assert.ok(hinges.every(([x,y,z])=>Math.abs(x)<.001&&Math.abs(y-1.075)<1e-4&&Math.abs(z-G.z0-4.03)<1e-4),'one transverse rear beltline hinge only');
  }else assert.ok(!hinges.length);
  // (the closed body hides both; the engine is drawn where it can be opened, the seats where one can look in)
  if(lod===3)assert.ok(interiorA.length>25,'real fixed rear engine present when open');
  if(lod>1)assert.ok(interiorB.length>12,'real fixed front seating present when closed/open');
 }
 const manta=roadTeam(2211).road,M=roadGeometry(manta);
 assert.equal(manta.open,undefined);
 assert.equal(ROAD_PAINT[manta.key].atlas.side,.215,'the flank artwork begins beside the white stripes');
 for(const lod of [-1,0,1,2,3]){
  const {v}=buildRoadCar(manta,lod),bubble=[];
  for(let k=0;k<v.length;k+=STRIDE)if(v[k+9]===K.GLASS&&v[k+1]>.85&&v[k+2]-M.z0>2.47&&v[k+2]-M.z0<3.50)bubble.push(v[k]);
  assert.ok(bubble.length>20,'real bubble canopy has finite glass surface');
  assert.ok(bubble.reduce((a,b)=>a+b,0)/bubble.length>.03,'the canopy stands to the right of the middle, as in the photograph of the casting from behind');
 }
 assert.equal(roadTeam(2210).road.open,undefined,'Corvette hood direction unverified: no fake hinge');
});
test('100% physical Microbus low cab and Mantaray single offset driver preserve real steering and glazing',()=>{
 for(const id of [2206,2211]){
  const spec=roadTeam(id).road,G=roadGeometry(spec);
  for(const lod of [2,3]){
   const {v,i}=buildRoadCar(spec,lod),pad=k=>lin('#202226').every((q,j)=>Math.abs(v[k+6+j]-q)<1e-5),n={wheel:0,seatL:0,seatR:0,floor:0,bubble:0,front:0,sideL:0,sideR:0,rear:0};
   const desired=id===2206?[-.36,1.09303,.585]:[.12,.86,2.71],seatXs=[];
   for(const idx of new Set(i)){
    const k=idx*STRIDE,x=v[k],y=v[k+1],z=v[k+2]-G.z0,kind=v[k+9],flag=v[k+16];
    if(flag===3){
     n.wheel++;for(const [j,q] of desired.entries())assert.ok(Math.abs(v[k+13+j]-(q+(j===2?G.z0:0)))<1e-5,'actual fixed driver steering centre '+id);
    }
    if(id===2206){
     // Actual open-SKU 54513-hcn-05 shows two LOW black seats, fixed under lifting
     // shell, a flat tray and front steering; there is no rear window.
     if(flag===0&&kind===K.COLOR&&Math.abs(x)>.16&&Math.abs(x)<.67&&y>.64&&y<1.07&&z>.75&&z<1.43)n[x<0?'seatL':'seatR']++;
     if(flag===0&&kind===K.COLOR&&Math.abs(x)<.68&&y>.18&&y<.42&&z>.50&&z<3.75)n.floor++;
    }else{
     // Actual 54536-03 rear shows a single driver bubble to the right of the middle;
     // the opposite side is not a passenger opening. No fictitious second seat.
     if(flag===0&&kind===K.COLOR&&v[k+10]>.40&&x>.02&&x<.34&&y>.60&&pad(k)&&y<1.03&&z>2.72&&z<3.22){n.seatL++;seatXs.push(x);}
     if(flag===0&&kind===K.COLOR&&v[k+10]>.40&&x>-.40&&x<-.10&&y>.60&&pad(k)&&y<1.03&&z>2.72&&z<3.22)n.seatR++;
     if(kind===K.GLASS&&y>.85&&z>2.47&&z<3.50)n.bubble++;
     if(flag===0&&kind===K.COLOR&&Math.abs(x)<.45&&y>.20&&y<.35&&z>2.40&&z<3.40)n.floor++;
    }
   }
   for(let k=0;k<i.length;k+=3){const j=i[k]*STRIDE;if(v[j+9]!==K.GLASS)continue;
    assert.ok([i[k+1],i[k+2]].every(x=>v[x*STRIDE+9]===K.GLASS),'glass is separate face geometry');
    const x=v[j+3],z=v[j+5];if(Math.abs(x)>.7)n[x>0?'sideR':'sideL']++;else if(Math.abs(z)>.15)n[z>0?'rear':'front']++;
   }
   assert.ok(n.wheel>100,'actual rollable steering wheel flag '+id);
   assert.ok(id===2206&&lod===2||n.floor>(id===2206?20:80),'fixed real lower compartment '+id);
   if(id===2206){assert.ok(n.seatL>=12&&n.seatR>=12&&n.front>400&&n.sideL>250&&n.sideR>250&&n.rear===0,'actual low cab and opaque cargo rear');}
   else{assert.ok(n.seatL>20&&n.seatR===0&&n.bubble>250&&n.sideL>5&&n.sideR>5&&n.front>100&&n.rear>100,'actual driver-only curved bubble '+JSON.stringify(n));assert.ok(seatXs.every(x=>x>0));}
  }
 }
});
