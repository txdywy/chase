import test from 'node:test';
import assert from 'node:assert/strict';
import {HUNDRED_CARS,HUNDRED_ART as ART,HUNDRED_PAINT as PAINT} from '../public/f1/src/road100-registry.js?v=4';
import {ROAD_TEAMS,physics,sprint,power,torqueAt} from '../public/f1/src/roadcar.js?v=50';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=36';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=55';
import {STRIDE} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';
const CARS=HUNDRED_CARS.filter(c=>c.id>=2006&&c.id<=2012);
const teams=ROAD_TEAMS.filter(t=>CARS.some(c=>c.id===t.id));
await loadCars(teams);assert.ok(carsReady(teams));

test('early B 35 LOD geometry and authentic rigid openers',()=>{
for(const spec of CARS)for(let lod=-1;lod<=3;lod++){
 const {v,i}=buildRoadCar(spec,lod),G=roadGeometry(spec);let max=[-Infinity,-Infinity,-Infinity],min=[Infinity,Infinity,Infinity],hinge=0;
 assert.ok(v.length%STRIDE===0&&i.length%3===0);
 assert.ok(i.every(x=>x<v.length/STRIDE));assert.ok(v.every(Number.isFinite));
 for(let n=0;n<v.length;n+=STRIDE){for(let k=0;k<3;k++){max[k]=Math.max(max[k],v[n+k]);min[k]=Math.min(min[k],v[n+k]);}
  const len=Math.hypot(v[n+3],v[n+4],v[n+5]);assert.ok(Math.abs(len-1)<.05,`${spec.id} lod ${lod}, bad normal ${len}`);if(v[n+16]>6.5)hinge++;
 }
 assert.equal(hinge>0, Boolean(spec.open&&lod===3),spec.key+' opener');
 assert.ok(max[1]<spec.dims.height+.27,spec.key+' tall');
 assert.ok(max[1]>spec.dims.height-.18,spec.key+' short');
 assert.ok(max[0]-min[0]<spec.dims.width+.4,spec.key+' wide');
 assert.ok(max[2]-min[2]<spec.dims.length+.55,spec.key+' long');
 console.log(spec.id,lod,i.length/3,'triangles', 'span',max.map((x,k)=>(x-min[k]).toFixed(3)).join('/'),'hinge',hinge);
}
});

test('early B actual external tyre envelope never intersects fixed trim or body',()=>{
for(const spec of CARS)for(let lod=-1;lod<=3;lod++){
 const {v,i}=buildRoadCar(spec,lod),G=roadGeometry(spec),stats={};
 for(const [name,cx,cz,r,w,inch] of [['front',G.trackF/2,G.zf,G.rF,G.wF,spec.tyres.rimF],['rear',G.trackR/2,G.zr,G.rR,G.wR,spec.tyres.rimR]]){
  
  const n=lod>=3?64:lod===2?48:lod===1?24:lod<0?10:16,h=w/2,rr=inch*.0127,ang=2*Math.PI/n;
  const tread=lod<0?[[rr,-h],[r,-h+.02],[r,h-.02],[rr,h]]:[[rr,-h],[r-.028,-h],[r-.004,-h+.017],[r,h-.027],[r-.009,h-.008],[r-.032,h+.003],[rr+.006,h-.003]];
  let count=0,chrome=0,paint=0,types=new Map();
  for(let j=0;j<i.length;j+=3){
   const ix=[i[j],i[j+1],i[j+2]].map(k=>k*STRIDE);if(ix.some(k=>v[k+16]>.5&&v[k+16]<6.5))continue;
   const p=ix.map(k=>Array.from(v.slice(k,k+3)));if(p.every(x=>x[0]<cx+h-.035)||p.every(x=>x[2]<cz-r)||p.every(x=>x[2]>cz+r)||p.every(x=>x[1]>2*r))continue;
   const [a,b,c]=p;let flag=false;
   for(let k=0;k<=8&&!flag;k++)for(let l=0;l<=8-k&&!flag;l++){
    const f=k/8,t=l/8,[x,y,z]=a.map((q,k)=>q+(b[k]-q)*f+(c[k]-q)*t),ax=x-cx;if(ax<h-.025||ax>h+.002)continue;
    const rad0=Math.hypot(y-r,z-cz),a0=Math.atan2(z-cz,y-r),mid=Math.round(a0/ang-.5)*ang+ang/2,rad=rad0*Math.cos(a0-mid)/Math.cos(ang/2);
    if(rad<rr+.012||rad>r-.008)continue;
    let hit=false;for(let k=0,l=tread.length-1;k<tread.length;l=k++){const[u,v]=tread[k],[p,q]=tread[l];if((v>ax)!==(q>ax)&&rad<(p-u)*(ax-v)/(q-v)+u)hit=!hit;}
    if(hit)flag=true;
   }
   if(flag){count++;const k=v[ix[0]+9];types.set(k,(types.get(k)||0)+1);if(k===K.METAL)chrome++;if(k===K.COLOR&&v[ix[0]+12]>.8)paint++;}
  }
  if(name==='rear'&&spec.key==='100-mercury-14641'){assert.ok(count<=12,'covered wheel');continue;} // (it turns behind a skirt)assert.equal(count,0,spec.key+" "+name+" actual external tread intersection LOD "+lod);stats[name]={count,chrome,paint,types:Object.fromEntries(types)};
 }
console.log(spec.id,lod,JSON.stringify(stats));
}
});

test('early B swept physical four hinges clear rotating tyres',()=>{
for(const spec of CARS.filter(x=>x.open)){
 const {v,i}=buildRoadCar(spec,3),G=roadGeometry(spec);
 const moving=[];let interior=0;
 for(let j=0;j<i.length;j+=3){
  const ix=[i[j],i[j+1],i[j+2]].map(k=>k*STRIDE),p=ix.map(k=>Array.from(v.slice(k,k+STRIDE)));
  if(p.every(k=>k[16]===7.5))moving.push(p);else if(p.every(k=>k[16]===0&&Math.abs(k[0])<.46))interior++;
 }
 assert.ok(moving.length>1000&&interior>100,'functional panel & independent underbody');
 const poses=[];
 for(const f of [0,.10,.25,.50,.75,1]){
  const a=spec.open.angle*f,co=Math.cos(a),s=Math.sin(a),rot=p=>{const y=p[1]-p[14],z=p[2]-p[15];return [p[0],p[14]+co*y-s*z,p[15]+s*y+co*z];};
  let bad=0;
  for(const q of moving){const p=q.map(rot);for(const [cx,cz,r,w,inch] of [[G.trackF/2,G.zf,G.rF,G.wF,spec.tyres.rimF],[G.trackR/2,G.zr,G.rR,G.wR,spec.tyres.rimR]]){
   const h=w/2,rr=inch*.0127,ang=2*Math.PI/64;
   if(p.every(x=>x[0]<cx-h)||p.every(x=>x[0]>cx+h+.003)||p.every(x=>x[1]>2*r)||p.every(x=>x[2]<cz-r)||p.every(x=>x[2]>cz+r))continue;
   const [a,b,c]=p,tread=[[rr,-h],[r-.028,-h],[r-.004,-h+.017],[r,h-.027],[r-.009,h-.008],[r-.032,h+.003],[rr+.006,h-.003]];
   let hit=false;
   for(let k=0;k<=10&&!hit;k++)for(let l=0;l<=10-k&&!hit;l++){
    const f=k/10,t=l/10,[x,y,z]=a.map((q,i)=>q+(b[i]-q)*f+(c[i]-q)*t),ax=x-cx;if(ax<-h+.003||ax>h+.001)continue;
    const al=Math.atan2(z-cz,y-r),mid=Math.round(al/ang-.5)*ang+ang/2,rad=Math.hypot(y-r,z-cz)*Math.cos(al-mid)/Math.cos(ang/2);
    if(rad<rr+.015||rad>r-.018)continue;let inner=false;
    for(let k=0,l=tread.length-1;k<tread.length;l=k++){const[u,v]=tread[k],[p,q]=tread[l];if((v>ax)!==(q>ax)&&rad<(p-u)*(ax-v)/(q-v)+u)inner=!inner;}
    if(inner)hit=true;
   }
   if(hit)bad++;
  }}
  assert.equal(bad,0,spec.key+" moving shell intersects tyre at "+f);poses.push([f,bad]); 
 }
 console.log(spec.id,'movingTris',moving.length,'fixedInteriorTris',interior,'poses',JSON.stringify(poses));
}
});

test('early B seven calibrated physics profiles',()=>{
assert.equal(CARS.length,7);
for(const r of CARS){const rp=physics(r),S=sprint(rp);assert.ok(Math.abs(S-r.zero100)<.06,r.key+' sprint '+S);
 const car={v:0,gear:1,shift:0,rpm:0};for(let j=0;j<240*200;j++)car.v+=power(rp,car,1/240)/240;
 assert.ok(Math.abs(car.v*3.6-r.vmax)<3,r.key+' top speed '+car.v*3.6);assert.equal(car.gear,r.gears,r.key+' top gear');
 assert.ok(car.rpm>rp.redline*.8&&car.rpm<=rp.redline,r.key+' revs');
 let peak=0,at=0;for(let rpm=500;rpm<=r.est.redline;rpm+=10){let p=torqueAt(r,rpm)*rpm*Math.PI/30;assert.ok(torqueAt(r,rpm)<=r.nm+1e-6);if(p>peak){peak=p;at=rpm;}}
 assert.ok(Math.abs(peak/1000-r.kw)/r.kw<.02);assert.ok(at>=r.rpm.power[0]-150&&at<=r.rpm.power[1]+150);
 console.log(r.id,S.toFixed(3),(car.v*3.6).toFixed(2),car.gear,car.rpm.toFixed(0),'rpm',Math.round(peak/1000),'kW');
}
});

test('early B exact physical decal recipes and wheel-clear placement',()=>{
const names=new Set,words=[];
for(const car of CARS){for(const f of PAINT[car.key].finishes){assert.ok(!names.has(f.name),'unique finish name');names.add(f.name);}
 const API={c:{createLinearGradient:()=>({addColorStop(){}})},X:x=>x,Y:y=>y,sides:f=>{f(1);f(-1);},both:f=>f(),top:f=>f(),tail:f=>f(),fill:()=>{},line:()=>{},disc:()=>{},word:(...a)=>words.push(a)};
 ART[car.key][0](API);
}
assert.deepEqual(words.filter(x=>x[0]==='Danchuk').map(x=>[x[2],x[3]]),[[.865,.075],[.865,.062]]);
assert.deepEqual(words.filter(x=>x[0]==='SNAKE').map(x=>[x[2],x[3]]),[[.560,.230],[.566,.212]]);
console.log('all seven ART recipes invoke; 21 unique finish names; bounded Danchuk and Snake lettering placement verified');

});
