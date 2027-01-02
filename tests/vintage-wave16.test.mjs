import test from'node:test';import assert from'node:assert/strict';
import{ROAD_TEAMS,loadCars,roadGeometry,buildRoadCar}from'./road100-production-modules.mjs';import{ROAD_PAINT}from'../public/f1/src/roadpaint.js?v=59';import{STRIDE,lin}from'../public/f1/src/mesh.js?v=5';import{K}from'../public/f1/src/car.js?v=7';import{seriesOf,makeGarageCatalog,matchesCatalog}from'../public/f1/src/garage.js?v=61';import{site}from'../scripts/site.mjs';
const cars=ROAD_TEAMS.filter(t=>[6024,6025,6026,6027].includes(t.id)).sort((a,b)=>a.id-b.id);await loadCars(cars);
test('four original 1969 Hong Kong Grand Prix castings with separate SKU, shape, source and applied paper markings',()=>{
 assert.deepEqual(cars.map(t=>t.road.physicalSku),['6262','6263','6264','6265']);const source=site().get('f1/sources.html'),cat=makeGarageCatalog(ROAD_TEAMS);for(const t of cars){const r=t.road;assert.equal(seriesOf(t),'vintage');assert.equal(r.vintageReleaseYear,1969);assert.equal(r.open,undefined);assert.equal(r.physicalVectorLivery,true);assert.equal(ROAD_TEAMS.filter(x=>x.road.physicalEdition===r.physicalEdition).length,1);assert.ok(matchesCatalog(cat.byId.get(t.id).text,r.physicalSku));assert.equal(source.split('<li id="'+r.key+'">').length,2);assert.ok(ROAD_PAINT[r.key].finishes[0].name.includes('原始实体'));assert.ok(!ROAD_PAINT[r.key].finishes[0].art);}
 const sections=cars.map(t=>JSON.stringify(roadGeometry(t.road).S.body));assert.equal(new Set(sections).size,4);
});
test('five LODs per exact casting: exposed wheel linkages, tinted screens, redline rolling wheels, no fake lamps or opening part',()=>{
 const blue=lin('#4b92b8'),bright=lin('#e0e1de');for(const t of cars){let previous=0;const r=t.road,G=roadGeometry(r);for(const lod of[-1,0,1,2,3]){const m=buildRoadCar(r,lod);assert.ok(m.v.every(Number.isFinite));assert.ok(m.i.every(i=>Number.isInteger(i)&&i>=0&&i<m.v.length/STRIDE));assert.ok(m.i.length>previous);previous=m.i.length;assert.ok(m.i.length/3<(lod===3?80000:lod===2?32000:12000));let f=0,b=0,glass=0,red=0,metal=0,chrome=0,left=0,right=0,frontPart=0,rearPart=0;
 for(let i=0;i<m.v.length;i+=STRIDE){const v=m.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,flag=Math.floor(v[i+16]+1e-5),k=v[i+9];assert.ok(Math.abs(Math.hypot(v[i+3],v[i+4],v[i+5])-1)<.001);assert.ok(d>=-.06&&d<=r.dims.length+.06);assert.ok(Math.abs(x)<=r.dims.width/2+.03);assert.ok(y>=-.003&&y<r.dims.height+.09);assert.ok(flag<6);assert.notEqual(k,K.LIGHT);if(flag===2)f++;if(flag===1)b++;if((flag===1||flag===2)&&v[i+6]>.45&&v[i+7]<.025&&v[i+8]<.04)red++;if(k===K.GLASS){glass++;assert.equal(flag,0);assert.ok(blue.every((q,j)=>Math.abs(v[i+6+j]-q)<1e-4));if(x<-.01)left++;if(x>.01)right++;}
 if(flag===0&&k===K.METAL){metal++;if(Math.abs(d-G.S.front)<.12&&Math.abs(x)>.35)frontPart++;if(Math.abs(d-G.S.front-G.WB)<.12&&Math.abs(x)>.35)rearPart++;}
 if(flag===0&&d>2.5&&y>.55&&bright.every((q,j)=>Math.abs(v[i+6+j]-q)<1e-4))chrome++;
 }
 assert.ok(f>100&&b>100&&glass>20&&metal>50&&frontPart>10&&rearPart>10,[t.id,lod,f,b,glass,metal,frontPart,rearPart]);if(lod>=1)assert.ok(red>30);assert.ok(chrome>20,[t.id,lod,chrome]);if(t.id===6027)assert.ok(right>left*3,[left,right]);else assert.ok(left>20&&right>20);
 }}
});

// The photographs of the casting (rear view, top view, right flank) show the cockpit on the right of the car and the turbine on the left.
test('Shelby 6265 is not two cockpits: the cockpit is on the right, the raised left turbine deck is solid across the full opening',()=>{
 const r=cars.find(t=>t.id===6027).road,G=roadGeometry(r),{v,i}=buildRoadCar(r,3);
 const top=(x,d)=>{const z=d+G.z0;let h=-Infinity;for(let k=0;k<i.length;k+=3){
  const [a,b,c]=[i[k],i[k+1],i[k+2]].map(j=>v.slice(j*STRIDE,j*STRIDE+3)),den=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);
  if(Math.abs(den)<1e-9)continue;
  const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/den,w=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/den;
  if(u>=-1e-5&&w>=-1e-5&&u+w<=1.00001)h=Math.max(h,a[1]*u+b[1]*w+c[1]*(1-u-w));
 }return h;};
 for(const d of [1.5,1.9,2.3,2.6])for(const x of [-.065,-.15,-.25,-.35,-.43,-.46])assert.ok(top(x,d)>.60,[x,d,top(x,d)]);
 assert.ok(top(-.25,2.45)-top(.312,2.45)>.13,'offset cockpit aperture is open, turbine deck is solid');
});
// A tub runs unbroken from one side round the front to the other: foot and rim both reach the middle.
const tubMeets=(v,G,x0,foot,rim)=>{const seen=[new Map(),new Map()];
 for(let i=0;i<v.length;i+=STRIDE){if(v[i+9]!==K.GLASS||Math.abs(v[i]-x0)>.002)continue;const y=v[i+1],d=v[i+2]-G.z0;
  for(const [k,p] of [foot,rim].entries())if(Math.hypot(y-p[0],d-p[1])<.012)seen[k].set(k,(seen[k].get(k)||0)+1);}
 for(const m of seen)assert.ok([...m.values()].some(n=>n>=1),'the tub is closed in the middle of its front');
 const sides=[0,0];for(let i=0;i<v.length;i+=STRIDE)if(v[i+9]===K.GLASS&&Math.abs(v[i]-x0)>.1)sides[+(v[i]>x0)]++;assert.ok(sides[0]>4&&sides[0]===sides[1],'the same glass on both sides');};
test('6262 tub closes round the front, the pod carries five silver bars behind the seat and print is right only',()=>{
 const r=cars.find(c=>c.id===6024).road,G=roadGeometry(r),silver=lin('#e0e1de'),paper=lin('#e9e5da');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),bars=new Set();let print=0;tubMeets(v,G,0,[.618,1.350],[.836,1.590]);
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(has(silver)&&y>.875&&Math.abs(x)>.06){const q=(d-2.69+.084)/.042,j=Math.round(q),w=.124*Math.sqrt(1-((-.084+j*.042)/.118)**2);if(j>=0&&j<5&&Math.abs(Math.abs(x)-w)<1e-4&&Math.abs(q-j)<.3)bars.add(j);}
   if(has(paper)){assert.ok(x>.35);assert.ok(v[i+3]>.85);assert.ok(d>1.68&&d<2.40);print++;}
  }
  assert.equal(bars.size,5);assert.ok(print>=10,String(print));
 }
});

test('6263 nose reads 48 from the front, eight stacks stand in the window and two pipes share the plated bar',()=>{
 const r=cars.find(c=>c.id===6025).road,G=roadGeometry(r),ink=lin('#1b1c1e'),silver=lin('#e0e1de');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),wells=new Set(),tips=new Set();let four=0,eight=0,bridge=0,flank=[0,0];tubMeets(v,G,0,[.655,1.270],[.840,1.478]);
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(has(ink)&&d<.70&&Math.abs(x)<.16&&y>.5){
    assert.ok(v[i+4]>-.2);if(v[i+4]<.75)continue;
    // (seen from the front the right of the car is on the left: the four, all strokes, then the eight with its two rounds)
    if(x>.01)four++;if(x<-.01)eight++;
   }
   if(has(ink)&&Math.abs(x)>.33&&d>1.6&&d<2.1){const out=Math.sign(x)*v[i+3];assert.ok(out>-.2);if(out>.7)flank[+(x>0)]++;}
   if(!has(silver))continue;
   for(const s of [-1,1])for(let j=0;j<4;j++){const D=2.522+j*.108;if(Math.abs(y-(.800-.07*(D-2.44)+.072))<1e-4&&Math.abs(Math.hypot(x-s*.054,d-D)-.027)<1e-4)wells.add(j+(s<0?4:0));}
   if(Math.abs(d-3.979)<1e-4&&Math.abs(Math.hypot(Math.abs(x)-.3515,y-.815)-.043)<1e-4)tips.add(Math.sign(x));
   if(d>3.59&&d<3.86&&Math.abs(x)<.12&&y>.74)bridge++;
  }
  assert.ok(four>=8&&eight>four,[four,eight]);assert.ok(Math.min(...flank)>=16,flank);assert.equal(wells.size,8);assert.equal(tips.size,2);assert.ok(bridge>=4,String(bridge));
 }
});

test('6264 three outward number ones, eight stacks on the tray and two megaphones side by side in the middle',()=>{
 const r=cars.find(c=>c.id===6026).road,G=roadGeometry(r),ink=lin('#1b1c1e'),silver=lin('#e0e1de');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),stacks=new Set(),tips=new Set();let nose=0,left=0,right=0;tubMeets(v,G,0,[.752,1.178],[.822,1.398]);
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(has(ink)&&d<.60&&Math.abs(x)<.14&&y>.5){assert.ok(v[i+4]>-.2);if(v[i+4]>.75)nose++;}
   if(has(ink)&&Math.abs(x)>.33&&d>1.8&&d<2.08){const out=Math.sign(x)*v[i+3];assert.ok(out>-.2);if(out>.75){if(x<0)left++;else right++;}}
   if(!has(silver))continue;
   for(const s of [-1,1])for(let j=0;j<4;j++){const D=2.545+j*.122;if(y>.84&&Math.abs(Math.hypot(x-s*.143,d-D)-.034)<1e-4)stacks.add(j+(s<0?4:0));}
   if(Math.abs(d-3.958)<1e-4){assert.ok(Math.abs(x)<.16);tips.add(Math.sign(x));}
  }
  assert.ok(Math.min(nose,left,right)>=5,[nose,left,right]);assert.equal(stacks.size,8);assert.equal(tips.size,2);
 }
});

// The photographs of the casting show a plain silver disc on the turbine side, not a grille, and three gills ahead of it.
test('6265 silver disc and three gills are on the left, side and rear numerals face out and the blue tub closes round the front',()=>{
 const r=cars.find(c=>c.id===6027).road,G=roadGeometry(r),ink=lin('#1b1c1e'),silver=lin('#e0e1de');
 for(const lod of [1,2,3]){
  const {v}=buildRoadCar(r,lod),front=new Map();let sides=[0,0],rear=0,disc=0;
  for(let i=0;i<v.length;i+=STRIDE){
   const x=v[i],y=v[i+1],d=v[i+2]-G.z0,has=c=>c.every((a,j)=>Math.abs(a-v[i+6+j])<1e-5);
   if(v[i+9]===K.GLASS&&Math.abs(x-.312)<.004&&d<2.0){const key=[y,d].map(q=>q.toFixed(3)).join();front.set(key,(front.get(key)||0)+1);}
   if(has(silver)&&d>2.6&&d<3.0){assert.ok(x<0);assert.ok(v[i+4]>.9);assert.ok(Math.hypot(x+.356,d-2.800)<.13);disc++;}
   if(!has(ink))continue;
   if(d<2.2&&d>1.9&&y<.55){const out=Math.sign(x)*v[i+3];assert.ok(out>-.2);if(out>.7)sides[+(x>0)]++;}
   if(d>3.3&&Math.abs(x)<.14&&y>.5){assert.ok(v[i+4]>-.2);if(v[i+4]>.7)rear++;}
  }
  assert.ok(front.size>=2,'the tub is closed in the middle of its front');
  assert.ok(disc>=12);assert.ok(Math.min(...sides,rear)>=20,[...sides,rear]);
 }
});

