import test from 'node:test';
import assert from 'node:assert/strict';
import {HUNDRED_CARS,HUNDRED_ART as ART,HUNDRED_PAINT as PAINT} from '../public/f1/src/road100-registry.js?v=4';
import {ROAD_TEAMS,physics,sprint,power,torqueAt} from '../public/f1/src/roadcar.js?v=50';
import {loadCars,carsReady} from '../public/f1/src/roadload.js?v=36';
import {buildRoadCar,roadGeometry} from '../public/f1/src/roadmodels.js?v=55';
import {STRIDE,lin} from '../public/f1/src/mesh.js?v=5';
import {K} from '../public/f1/src/car.js?v=7';
const CARS=HUNDRED_CARS.filter(c=>c.id>=2013&&c.id<=2018);
const teams=ROAD_TEAMS.filter(t=>CARS.some(c=>c.id===t.id));
await loadCars(teams);assert.ok(carsReady(teams));

test('early C 30 meshes: authentic five LODs',()=>{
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

test('early C actual external tyre clearances',()=>{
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
  assert.equal(count,0,spec.key+" "+name+" actual external tread intersection LOD "+lod);stats[name]={count,chrome,paint,types:Object.fromEntries(types)};
 }
 console.log(spec.id,lod,JSON.stringify(stats));
}
});

test('early C six physically verified swept hoods',()=>{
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

test('early C simulator calibration',()=>{
assert.equal(CARS.length,6);
for(const r of CARS){const rp=physics(r),S=sprint(rp);assert.ok(Math.abs(S-r.zero100)<.06,r.key+' sprint '+S);
 const car={v:0,gear:1,shift:0,rpm:0};for(let j=0;j<240*200;j++)car.v+=power(rp,car,1/240)/240;
 assert.ok(Math.abs(car.v*3.6-r.vmax)<3,r.key+' top speed '+car.v*3.6);assert.equal(car.gear,r.gears,r.key+' top gear');
 assert.ok(car.rpm>rp.redline*.8&&car.rpm<=rp.redline,r.key+' revs');
 let peak=0,at=0;for(let rpm=500;rpm<=r.est.redline;rpm+=10){let p=torqueAt(r,rpm)*rpm*Math.PI/30;assert.ok(torqueAt(r,rpm)<=r.nm+1e-6);if(p>peak){peak=p;at=rpm;}}
 assert.ok(Math.abs(peak/1000-r.kw)/r.kw<.02);assert.ok(at>=r.rpm.power[0]-150&&at<=r.rpm.power[1]+150);
 console.log(r.id,S.toFixed(3),(car.v*3.6).toFixed(2),car.gear,car.rpm.toFixed(0),'rpm',Math.round(peak/1000),'kW');
}
});

test('early C source-specific livery recipes',()=>{
const names=new Set,words=[];
for(const car of CARS){for(const f of PAINT[car.key].finishes){assert.ok(!names.has(f.name),'duplicate finish');names.add(f.name);}
 const API={both:f=>f(),top:f=>f(),tail:f=>f(),fill:()=>{},line:()=>{},disc:()=>{},word:(...a)=>words.push(a)};
 ART[car.key][0](API);
}
assert.ok(words.filter(x=>x[0]==='43').length>=4);
assert.ok(words.some(x=>x[0]==='277 H.P.')&&words.some(x=>x[0]==='PETTY ENGINEERING'));
assert.ok(words.some(x=>x[0]==='Plymouth')&&words.some(x=>x[0]==='cross fire injection'));
console.log('all six ART recipes invoke; 18 unique labels; Olds #43 Petty/277HP, Superbird Plymouth and C3 Cross Fire Injection verified');
});

test('early C actual final closed hood raster',()=>{
for(const spec of CARS){
 const {v,i}=buildRoadCar(spec,3),G=roadGeometry(spec);
 const bins=new Map(),step=.020,moving=[],id=k=>Math.round(k/step),key=(x,z)=>x+','+z;
 for(let j=0;j<i.length;j+=3){
  const ix=[i[j],i[j+1],i[j+2]].map(k=>k*STRIDE);if(ix.some(k=>v[k+16]!==7.5))continue;
  const [a,b,c]=ix.map(k=>Array.from(v.slice(k,k+3)));moving.push(...ix);
  const d=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]);if(Math.abs(d)<1e-9)continue;
  for(let x=id(Math.min(a[0],b[0],c[0]))-1;x<=id(Math.max(a[0],b[0],c[0]))+1;x++)for(let z=id(Math.min(a[2],b[2],c[2]))-1;z<=id(Math.max(a[2],b[2],c[2]))+1;z++){
   const X=x*step-a[0],Z=z*step-a[2],f=(X*(c[2]-a[2])-Z*(c[0]-a[0]))/d,t=((b[0]-a[0])*Z-(b[2]-a[2])*X)/d;
   if(f<-.02||t<-.02||f+t>1.02)continue;const y=a[1]+f*(b[1]-a[1])+t*(c[1]-a[1]);
   const k=key(x,z);bins.set(k,Math.max(bins.get(k)??-Infinity,y));
  }
 }
 let fixed=0,above=0,delta=-Infinity,first=null;
 for(let k=0;k<v.length;k+=STRIDE){
  const [x,y,z]=v.slice(k,k+3),d=z-G.z0;
  if(v[k+16]!==0||Math.abs(x)>.38||d<.35||d>1.35||y<.38)continue;
  const roof=bins.get(key(id(x),id(z)));if(roof===undefined)continue;
  fixed++;delta=Math.max(delta,y-roof);if(y>roof+.027){above++;first??=[x,y,d,roof];}
 }
 // Confirm opening raises the central panel significantly in its actual intended direction.
 const p=moving.map(k=>Array.from(v.slice(k,k+STRIDE))).find(q=>Math.abs(q[0])<.02&&q[2]-G.z0>.72&&q[2]-G.z0<1.25);
 assert.ok(p,'moving center skin');const a=spec.open.angle,y=p[1]-p[14],z=p[2]-p[15],lift=p[14]+Math.cos(a)*y-Math.sin(a)*z-p[1];
 assert.ok(lift>.12,spec.key+' correct opening direction '+lift);
 console.log(spec.id,'fixed samples',fixed,'worst stationary above skin',delta.toFixed(4),'above tolerance',above,'lift',lift.toFixed(3),first);
 assert.ok(fixed>=15);assert.equal(above,0,spec.key+' fixed engine protrudes through closed hood');
}
});

test('early C true single windscreen and paired seats',()=>{
const targets={
 // (redrawn: a dished seat a side, pleats, and a bench behind, all in one cream hide on a floor of a darker one)
 2015:{front:2.60,back:3.23,seat:'#e2dcbe',base:'#c3ba90',bench:false,floor:.44,column:[.95,.44]},
 2016:{front:2.40,back:null,seat:'#ded5b7',base:'#a59d7e',bench:false},
 2017:{front:2.39,back:3.25,seat:'#f0efe9',base:'#5ca540',bench:true}
};
for(const spec of CARS.filter(c=>targets[c.id]))for(const detail of [2,3]){
 const m=targets[spec.id],{v,i}=buildRoadCar(spec,detail),{z0,S}=roadGeometry(spec),panes=[0,0,0,0],seat=lin(m.seat),base=lin(m.base),bucket=[0,0],rear=[0,0];let wheel=0,floor=0,mid=0;
 assert.ok(S.cabin.open?.bare);
 for(let k=0;k<v.length;k+=STRIDE){
  const x=v[k],y=v[k+1],d=v[k+2]-z0,f=v[k+16],kind=v[k+9];
  if(f===3){wheel++;const [h,back]=m.column||[.78,.30];assert.ok(Math.abs(v[k+13]+.34)<(m.column?.01:1e-5)&&Math.abs(v[k+14]-h)<(m.column?.01:1e-5)&&Math.abs(v[k+15]-z0-S.cabin.a-back)<(m.column?.01:1e-5));assert.ok(Math.abs(d-S.cabin.a-back)<(m.column?.08:.06));}
  if(kind===K.COLOR&&seat.every((c,j)=>Math.abs(c-v[k+6+j])<1e-6)&&y>.39){
   if(Math.abs(d-m.front)<.32){assert.equal(f,0);if(Math.abs(x)>.13)bucket[+(x>0)]++;if(Math.abs(x)<.06)mid++;}
   if(d>3.0&&d<3.48&&y>.48){assert.equal(f,0);if(Math.abs(x)>.13)rear[+(x>0)]++;}
  }
  if(kind===K.COLOR&&base.every((c,j)=>Math.abs(c-v[k+6+j])<1e-6)&&Math.abs(d-m.front-.15)<.88&&y>.30&&y<(m.floor??.39)&&f===0)floor++;
 }
 for(let k=0;k<i.length;k+=3){const a=i[k]*STRIDE;if(v[a+9]!==K.GLASS)continue;
  for(let j=0;j<3;j++){const q=i[k+j]*STRIDE;assert.equal(v[q+9],K.GLASS);assert.equal(v[q+16],0,'fixed windscreen with separate hinged hood');}
  const nx=v[a+3],nz=v[a+5];if(Math.abs(nx)>.7)panes[+(nx>0)]++;else if(Math.abs(nz)>.15)panes[2+Number(nz>0)]++;
 }
 console.log(spec.id,detail,{wheel,bucket,mid,rear,floor,panes});
 assert.ok(wheel>100&&bucket.every(n=>n>30)&&floor>=8);
 assert.ok((m.column?panes[0]<=8&&panes[0]===panes[1]:panes[0]===0&&panes[1]===0)&&panes[2]>40&&panes[3]===0);
 if(m.bench)assert.ok(mid>=12,'actual full-width bench');else assert.ok(mid===0,'distinct paired front buckets');
 if(m.back)assert.ok(rear.every(n=>n>=8),'rear bench');else assert.deepEqual(rear,[0,0],'two-place C5');
}
});


test('early C Superbird interior below actual roof and only wing above roof',()=>{
const spec=CARS.find(c=>c.id===2014),{z0,S}=roadGeometry(spec),paint=lin(spec.paint);
const colors=['#1a1c20','#20211f','#232521','#0d0e11'].map(lin),same=(v,k,c)=>c.every((x,j)=>Math.abs(v[k+6+j]-x)<1e-5);
for(const lod of [2,3]){
 const {v,i}=buildRoadCar(spec,lod),roof=[],seat=[];
 let above=0,wing=0,highest=0,opaque=0;
 for(let k=0;k<v.length;k+=STRIDE){
  const [x,y,z]=v.slice(k,k+3),d=z-z0;
  if(y>1.435){assert.ok(d>5.25&&d<5.70,'only exact wing projection may exceed roof: '+[x,y,d]);assert.ok(same(v,k,paint),'above roof paint');wing++;}
  if(d<4.35)highest=Math.max(highest,y); // actual highest roof apart from wing
  if(d>2.85&&d<3.45&&Math.abs(x)<.59&&y>1.02&&v[k+9]===K.COLOR&&colors.some(c=>same(v,k,c))&&[.51,.78].some(r=>Math.abs(v[k+10]-r)<1e-5))seat.push([x,y,z,v[k+10],v[k+11],v[k+12]]);
 }
 for(let j=0;j<i.length;j+=3){
  const ix=[i[j],i[j+1],i[j+2]].map(k=>k*STRIDE);
  if(ix.some(k=>!same(v,k,paint)||v[k+9]!==K.COLOR||v[k+1]<1.12||v[k+2]-z0>3.90||v[k+2]-z0<2.55))continue;
  const p=ix.map(k=>Array.from(v.slice(k,k+3)));roof.push(p);
 }
 let worst=-Infinity,covered=0,missing=[];
 for(const [x,y,z,rough,metal,coat] of seat){
  let local=-Infinity;
  for(const [a,b,c] of roof){
   const d=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(Math.abs(d)<1e-10)continue;
   const X=x-a[0],Z=z-a[2],f=(X*(c[2]-a[2])-Z*(c[0]-a[0]))/d,t=((b[0]-a[0])*Z-(b[2]-a[2])*X)/d;
   if(f<-.002||t<-.002||f+t>1.002)continue;
   local=Math.max(local,a[1]+f*(b[1]-a[1])+t*(c[1]-a[1]));
  }
  if(Number.isFinite(local)){covered++;worst=Math.max(worst,y-local);if(y>local-.012)above++;}
  else missing.push([x,y,z-z0,rough,metal,coat]);
 }
 console.log(lod,{wing,highest,seat:seat.length,roofTris:roof.length,covered,above,worst,missing:missing.length,first:missing.slice(0,8)});
 assert.ok(wing>40&&highest<1.435&&highest>1.36);
 assert.ok(roof.length>100&&seat.length>70&&covered>=seat.length*.75);
 assert.equal(above,0,'no dark seat or mirror vertex may pierce actual roof shell');
 assert.ok(missing.every(q=>q[1]<1.20),'every high cockpit vertex lies below actual opaque paint');
}

});


test('early C radiator lies below actual closed exterior nose',()=>{
for(const spec of CARS){
 // (the redrawn Firebird and Corvette have the bays of their donors, whose coolers stand behind a plate under the lid's edge)
 if(spec.id===2015||spec.id===2018)continue;
 const {v,i}=buildRoadCar(spec,3),{z0}=roadGeometry(spec),paint=lin(spec.paint),bird=spec.id===2014,black=bird?[.012,.013,.015]:lin('#0d0e11'),same=(k,c)=>c.every((x,j)=>Math.abs(v[k+6+j]-x)<1e-5);
 // (the long nose cone of the Superbird sets its radiator further back)
 const at=bird?.90:.25,skin=[],radiator=[];
 for(let j=0;j<i.length;j+=3){const a=[i[j],i[j+1],i[j+2]].map(q=>q*STRIDE);
  if(a.some(k=>v[k+9]!==K.COLOR||!same(k,paint)||v[k+2]-z0>at+.45||v[k+1]<.30))continue;
  skin.push(a.map(k=>Array.from(v.slice(k,k+3))));
 }
 for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]===0&&v[k+9]===K.COLOR&&same(k,black)&&Math.abs(v[k+10]-(bird?.84:.65))<1e-5&&Math.abs(v[k+2]-z0-at)<.034&&Math.abs(v[k])<.45)radiator.push(Array.from(v.slice(k,k+3)));
 let worst=-Infinity,n=0;
 for(const [x,y,z] of radiator){
  let cap=-Infinity;
  for(const [a,b,c] of skin){
   const d=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(Math.abs(d)<1e-10)continue;
   const X=x-a[0],Z=z-a[2],f=(X*(c[2]-a[2])-Z*(c[0]-a[0]))/d,t=((b[0]-a[0])*Z-(b[2]-a[2])*X)/d;
   if(f<-.002||t<-.002||f+t>1.002)continue;
   cap=Math.max(cap,a[1]+f*(b[1]-a[1])+t*(c[1]-a[1]));
  }
  if(Number.isFinite(cap)){n++;worst=Math.max(worst,y-cap);}
 }
 console.log(spec.id,{vertices:radiator.length,inside:n,worst});
 assert.ok(radiator.length>=20&&n===radiator.length&&worst<-.015,'radiator remains beneath real closed nose skin');
}

});


test('early C Oldsmobile real white wheels and number-clear trim',()=>{
const spec=CARS.find(c=>c.id===2013),{z0}=roadGeometry(spec);
for(const lod of [-1,0,1,2,3]){
 const {v,i}=buildRoadCar(spec,lod),p=lin('#f7f6f1');let trim=0,disc=0,exteriorChrome=0;
 for(let k=0;k<v.length;k+=STRIDE){
  const [x,y,z]=v.slice(k,k+3),d=z-z0,f=v[k+16],kind=v[k+9];
  if(Math.abs(x)>.75&&d>2.10&&d<2.86&&y>.46&&y<.85&&f===0&&kind===K.METAL)trim++;
  if(f>=1&&f<2.3&&kind===K.COLOR&&p.every((c,j)=>Math.abs(c-v[k+6+j])<1e-6))disc++;
  if(Math.abs(x)>.78&&d>3.15&&d<5.21&&y>.70&&y<.95&&f===0&&kind===K.METAL)exteriorChrome++;
 }
 console.log(lod,{trim,disc,exteriorChrome});
 assert.equal(trim,0,'no chrome intersects body #43 number');
 assert.ok(disc>20&&exteriorChrome>10,'white disc and genuine rear spear must remain');
}

});

// Exact green 23399 front has three continuous polished bars; test all ten
// lateral bins per bar against frontmost actual painted mesh, not a recipe.
test('early C Ford 23399 full-width three grille bars remain fixed outside real nose at every LOD',()=>{
 const c=CARS.find(c=>c.id===2017),{z0}=roadGeometry(c),col=lin('#dededb'),paint=lin(c.paint);
 for(let l=-1;l<=3;l++){
  const {v,i}=buildRoadCar(c,l),bars=Array.from({length:3},()=>Array(10)),tris=[];
  const same=(k,c)=>c.every((q,j)=>Math.abs(q-v[k+6+j])<1e-5);
  for(let k=0;k<i.length;k+=3){const ids=[i[k],i[k+1],i[k+2]].map(j=>j*STRIDE);
   if(ids.some(q=>!same(q,paint)||v[q+9]!==K.COLOR||v[q+2]-z0>.65||v[q+1]>.65))continue;
   tris.push(ids.map(q=>[v[q],v[q+1],v[q+2]]));
  }
  for(let k=0;k<v.length;k+=STRIDE){
   const x=v[k],y=v[k+1],z=v[k+2]-z0;
   if(z>.30||Math.abs(x)>.555||v[k+16]!==0||v[k+9]!==K.METAL||!same(k,col))continue;
   const b=Math.round((y-.31-.026*(x/.555)**2)/.064);
   if(b<0||b>2||Math.abs(y-(.31+b*.064+.026*(x/.555)**2))>.023)continue;
   const n=Math.min(9,Math.max(0,Math.floor((x+.555)/1.11*10)));
   if(!bars[b][n]||bars[b][n][2]>v[k+2])bars[b][n]=[x,y,v[k+2]];
  }
  for(const arr of bars)for(let n=0;n<10;n++){
   assert.ok(arr[n],`LOD ${l}: missing continuous grille bin ${n}`);
   const [x,y,z]=arr[n];let skin=Infinity;
   for(const [a,b,c] of tris){
    const d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);if(Math.abs(d)<1e-8)continue;
    const X=x-a[0],Y=y-a[1],u=(X*(c[1]-a[1])-Y*(c[0]-a[0]))/d,w=((b[0]-a[0])*Y-(b[1]-a[1])*X)/d;
    if(u<-.001||w<-.001||u+w>1.001)continue;skin=Math.min(skin,a[2]+u*(b[2]-a[2])+w*(c[2]-a[2]));
   }
   assert.ok(Number.isFinite(skin)&&z<skin-.015,`LOD ${l}: grille is outside the painted nose, ${z-skin}`);
  }
 }
});
