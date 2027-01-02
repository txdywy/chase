import test from 'node:test';
import assert from 'node:assert/strict';
import {roadTeam} from '../public/f1/src/roadcar.js?v=61';
import {loadCars} from '../public/f1/src/roadload.js?v=49';
import {roadGeometry,buildRoadCar} from '../public/f1/src/roadmodels.js?v=66';
import {K} from '../public/f1/src/car.js?v=7';
import {ROAD_PAINT} from '../public/f1/src/roadpaint.js?v=59';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
const midBTeams=[2212,2213,2214,2215,2216,2217].map(roadTeam);
await loadCars(midBTeams);

test('100% mid C: actual fixed bright trim clears wheel openings at all five LODs',()=>{
 for(const t of midBTeams){const c=t.road,G=roadGeometry(c);if(c.id===2217||c.id===2213)continue; // (redrawn: the wheels of 2213 stand clear of its body; the 2217: its plated parts have a test of their own below)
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
test('100% third-wave physical single-driver drag cockpits; topless Ford split glass and seats',()=>{
 for(const id of [2212,2215,2217]){
  const c=roadTeam(id).road,G=roadGeometry(c),pivot={2212:[0,.66,2.66],2215:[-.29,.99,1.695],2217:[0,.92,1.88]}[id];
  assert.equal(Boolean(G.S.central),id!==2215);assert.ok(G.S.cabin.solo);
  for(const detail of [2,3]){
   const {v,i}=buildRoadCar(c,detail),n={wheel:0,seat:0,passenger:0,floor:0,glass:0,front:0,rear:0,sideL:0,sideR:0,white:[0,0],red:[0,0]};
   for(const j of new Set(i)){const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-G.z0,kind=v[k+9],f=v[k+16],color=h=>lin(h).every((a,b)=>Math.abs(v[k+6+b]-a)<1e-5);
    if(f===3){n.wheel++;for(let j=0;j<3;j++)assert.ok(Math.abs(v[k+13+j]-(pivot[j]+(j===2?G.z0:0)))<1e-5,c.key+' genuine driver steering pivot');}
    if(kind===K.COLOR&&f===0&&d>G.S.seat-.40&&d<G.S.seat+.42&&y>.32&&(color('#242627')||color('#222427')||color('#26282c'))){if(Math.abs(x)<.26)n.seat++;else n.passenger++;}
    if(kind===K.COLOR&&f===0&&Math.abs(x)<.56&&d>G.S.seat-.6&&d<G.S.seat+.6&&y>.15&&y<.36)n.floor++;
    if(kind===K.GLASS&&y>.60)n.glass++;
    if(id===2215&&kind===K.COLOR&&f===0&&Math.abs(x)>.1&&Math.abs(x)<.6&&d>2.1&&d<2.78){if(color('#efeee4'))n.white[+(x>0)]++;if(color('#cf2527'))n.red[+(x>0)]++;}
   }
   for(let j=0;j<i.length;j+=3){const k=i[j]*STRIDE;if(v[k+9]!==K.GLASS)continue;assert.ok([i[j+1],i[j+2]].every(a=>v[a*STRIDE+9]===K.GLASS));const x=v[k+3],z=v[k+5];if(Math.abs(x)>.7)n[x>0?'sideR':'sideL']++;else if(Math.abs(z)>.15)n[z>0?'rear':'front']++;}
   assert.ok(n.wheel>100&&n.floor>=(id===2215||id===2217?8:35)&&n.glass>(id===2215?60:200),c.key+' steering/floor/glass '+JSON.stringify(n));
   if(id===2215){assert.ok(n.white.every(a=>a>=30)&&n.red.every(a=>a>=12)&&n.front>=80&&n.rear===0,c.key+' exact low red/ivory open seating and split screen, no fictitious roof');}
   else{assert.ok(n.seat>50&&n.passenger===0&&n.sideL>140&&n.sideR>140&&n.front>(id===2217?90:180)&&n.rear>(id===2217?90:400),c.key+' single centered driver and genuine glazing '+JSON.stringify(n));}
  }
 }
});
test('100% belly tank 54520: one driver in the middle behind an open clear cowl, a brown pad, four wheels clear of the body',()=>{
 const c=roadTeam(2213).road,G=roadGeometry(c);assert.ok(G.S.central&&G.S.cabin.solo);assert.equal(c.open,undefined);
 for(const detail of [2,3]){
  const {v,i}=buildRoadCar(c,detail),n={wheel:0,pad:0,glass:0,behind:0};
  for(const j of new Set(i)){const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-G.z0,kind=v[k+9],f=v[k+16];
   if(f===3){n.wheel++;[0,.965,1.50].forEach((q,a)=>assert.ok(Math.abs(v[k+13+a]-(q+(a===2?G.z0:0)))<1e-5,'steering pivot in the middle'));}
   if(kind===K.COLOR&&f===0&&lin('#8a4a26').every((a,b)=>Math.abs(v[k+6+b]-a)<1e-5)){n.pad++;assert.ok(Math.abs(x)<.24&&d>1.4&&d<1.9);}
   if(kind===K.GLASS){n.glass++;if(d>1.88)n.behind++;assert.ok(Math.abs(x)<.26&&y>.7&&y<1.30);}
   // (between the wheels the body is a tank: nothing painted reaches out to them)
   if(kind===K.PAINT&&f===0)assert.ok(Math.abs(x)<.50,'the tank is narrow');}
  assert.ok(n.wheel>100&&n.pad>50&&n.glass>150&&n.behind===0,JSON.stringify(n));
 }
});
test('100% ’37 Pro Mod 54528: lightless drag car has real front spear, chute wall, slicks and extended wheelie nose',()=>{
 const c=roadTeam(2217).road,G=roadGeometry(c);
 assert.equal(c.open,undefined,'removable engine cover mechanism not established; no invented hinge');
 for(const detail of [-1,0,1,2,3]){
  const {v,i}=buildRoadCar(c,detail),n={spear:0,chute:0,bar:0,face:0,wrongFace:0,slickL:0,slickR:0,light:0},color=(k,h)=>lin(h).every((a,b)=>Math.abs(v[k+6+b]-a)<1e-5);
  for(const j of new Set(i)){const k=j*STRIDE,x=v[k],y=v[k+1],d=v[k+2]-G.z0,kind=v[k+9],f=v[k+16];
   if(kind===K.LIGHT)n.light++;
   const plate=kind===K.COLOR&&[.78,.78,.79].every((a,b)=>Math.abs(v[k+6+b]-a)<1e-5)&&v[k+11]>.9;
   if(plate&&Math.abs(x)<.07&&d<.50&&y>.24&&y<1.00&&v[k+5]<-.6)n.spear++;
   // (the casting's tail slants forward under a high deck: the packs sit in its upper edge, a panel in the car's paint closes it, the long bar is black)
   if(kind===K.COLOR&&Math.abs(x)<.32&&d>4.60&&d<4.90&&y>1.05&&y<1.33&&color(k,'#d8d8d6'))n.chute++;
   if(kind===K.COLOR&&Math.abs(x)<.24&&d>4.50&&d<5.45&&y>.36&&y<.70&&v[k+6]<.05)n.bar++;
   if(kind===K.COLOR&&d>4.33&&d<4.72&&Math.abs(x)<.8&&y>.60&&y<1.23&&color(k,c.paint)&&Math.abs(v[k+3])<.2&&v[k+4]<-.2){if(v[k+5]>.5)n.face++;else n.wrongFace++;}
   if(kind===K.RUBBER&&Math.floor(f+1e-4)===1&&Math.abs(x)>.55)n[x>0?'slickR':'slickL']++;
   assert.ok(f<7,'all parts static absent direct hinge evidence');
  }
  assert.ok(n.spear>=(detail<1?9:10)&&n.chute>=10&&n.bar>=20&&n.face>=8&&n.wrongFace===0&&n.slickR>=(detail<1?40:80)&&n.slickL>=(detail<1?40:80)&&n.light===0,JSON.stringify(n)+' detail '+detail);
 }
});
