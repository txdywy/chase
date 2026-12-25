// Procedural 2026-regulation Formula 1 car (unofficial, generic): 3.4 m wheelbase, 1.9 m width,
// 18-inch wheels with the narrower, smaller 2026 tyres, halo, no beam wing, three-element active
// rear wing and a two-flap active front wing. Local frame: x right, y up, -z forward. One mesh
// serves every car; liveries are painted in the shader from team colours and a decal atlas.
import {Geo,lin} from './mesh.js?v=5';
import {LIVERIES,COMPOUNDS} from './liveries.js?v=2';

// material: [kind, roughness, metalness, clearcoat]. Painted panels: PAINT (chassis, nose, halo,
// mirrors), POD (sidepods), COVER (airbox, fin), FRONT / REAR (wings), ACCENT (team secondary).
export const K={PAINT:0,ACCENT:1,CARBON:2,RUBBER:3,METAL:4,GLASS:5,LIGHT:6,COLOR:7,POD:8,REAR:9,FRONT:10,COVER:11,SCREEN:12,HELMET:13,DISC:14,BLUR:15};
// Vertex flags in extra.w (pivot in extra.xyz). A fractional part carries the element's maximum
// rotation in radians: 4.24 is a front flap that drops by 0.24 rad in straight-line mode.
export const FLAG={REAR_WHEEL:1,FRONT_WHEEL:2,STEERING:3,FRONT_FLAP:4,REAR_FLAP:5,DRIVER:6};
const PAINT=[K.PAINT,.3,0,1],ACCENT=[K.ACCENT,.3,0,1],CARBON=[K.CARBON,.36,0,.7],FLOOR=[K.CARBON,.56,0,.2],ARM=[K.CARBON,.42,0,.45],RUBBER=[K.RUBBER,.86,0,0];
const POD=[K.POD,.3,0,1],REAR=[K.REAR,.3,0,1],FRONT=[K.FRONT,.3,0,1],COVER=[K.COVER,.3,0,1];
const METAL=[K.METAL,.3,1,0],DARKMETAL=[K.METAL,.42,.85,0],HEAT=[K.METAL,.28,1,0],MIRROR=[K.METAL,.04,1,0];
const GLASS=[K.GLASS,.05,0,1],LIGHT=[K.LIGHT,.4,0,0],SCREEN=[K.SCREEN,.25,0,.8],HELMET=[K.HELMET,.18,0,1];
const COLOR=(r,mt=0,cc=0)=>[K.COLOR,r,mt,cc];
const W=[1,1,1],black=lin('#0e0f12'),carbon=lin('#25282d'),steel=lin('#9aa1aa'),tire=lin('#161719'),lens=lin('#141a24');
const pad=lin('#1c1e23'),pipe=lin('#b9a58c');

export const DIM={wheelbase:3.4,front:-1.72,rear:1.68,radius:.3525,rearRadius:.355,length:5.4,width:1.9};
// Round the corners of a convex polygon with quadratic arcs (keeps it convex for the plate fans).
function rounded(poly,r,n=3){
 const out=[];
 for(let i=0;i<poly.length;i++){
  const p=poly[i],a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const la=Math.hypot(a[0]-p[0],a[1]-p[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]),rr=Math.min(r,la/2.1,lb/2.1);
  const s=[p[0]+(a[0]-p[0])/la*rr,p[1]+(a[1]-p[1])/la*rr],e=[p[0]+(b[0]-p[0])/lb*rr,p[1]+(b[1]-p[1])/lb*rr];
  for(let k=0;k<=n;k++){const t=k/n,u=1-t;out.push([u*u*s[0]+2*u*t*p[0]+t*t*e[0],u*u*s[1]+2*u*t*p[1]+t*t*e[1]]);}
 }
 return out;
}
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};

export function buildCar(detail=1){
 const g=new Geo(),hi=detail>0,far=detail<0,mid=!hi&&!far;
 const {front:zf,rear:zr,radius:Rf,rearRadius:Rr}=DIM;
 const S=(h,m,f)=>hi?h:far?f:m;

 // ---- Survival cell, nose, engine cover and rear crash structure: one smooth loft ----
 g.loft([
  {z:-2.79,w:.06,top:.205,bot:.125,e:2.2},
  {z:-2.70,w:.12,top:.245,bot:.12,e:2.3},
  {z:-2.48,w:.18,top:.30,bot:.12,e:2.5},
  {z:-2.18,w:.235,top:.375,bot:.12,e:2.7},
  {z:-1.88,w:.28,top:.45,bot:.12,e:2.9},
  {z:-1.56,w:.33,top:.525,bot:.115,e:3.1},
  {z:-1.2,w:.405,top:.595,bot:.105,e:3.3},
  {z:-.86,w:.50,top:.64,bot:.095,e:3.5},
  {z:-.56,w:.585,top:.662,bot:.085,e:3.7},
  {z:-.2,w:.64,top:.665,bot:.08,e:3.8},
  {z:.18,w:.66,top:.672,bot:.08,e:3.8,wt:.6},
  {z:.55,w:.60,top:.73,bot:.085,e:3.3,wt:.36},
  {z:.95,w:.48,top:.705,bot:.10,e:3.0,wt:.28},
  {z:1.35,w:.35,top:.615,bot:.13,e:2.8,wt:.2},
  {z:1.75,w:.245,top:.51,bot:.17,e:2.6},
  {z:2.1,w:.185,top:.43,bot:.22,e:2.4},
  {z:2.36,w:.15,top:.38,bot:.245,e:2.3},
  {z:2.445,w:.13,top:.36,bot:.255,e:2.2},
 ],{seg:S(32,20,10),sub:S(3,2,1),c:W,m:PAINT});

 // ---- Roll hoop and airbox: intake above the driver's head, sloping into a slim spine ----
 {
  const box=g.loft([
   {z:-.02,w:.215,wt:.11,top:.975,bot:.80,e:2.6,dz:-.015},
   {z:.12,w:.25,wt:.12,top:.995,bot:.70,e:2.8},
   {z:.45,w:.235,wt:.10,top:.95,bot:.70,e:2.8},
   {z:.9,w:.17,wt:.07,top:.835,bot:.66,e:2.6},
   {z:1.35,w:.10,wt:.045,top:.70,bot:.58,e:2.4},
   {z:1.72,w:.05,top:.575,bot:.50,e:2.2},
  ],{seg:S(22,14,8),sub:S(3,2,1),c:W,m:COVER,caps:far?true:[false,true]});
  if(!far){
   const duct=g.loft([
    {z:-.02,w:.17,wt:.08,top:.955,bot:.815,e:2.6,dz:-.015},
    {z:.14,w:.12,wt:.05,top:.93,bot:.84,e:2.4},
   ],{seg:S(22,14,8),sub:1,c:black,m:COLOR(.9),caps:[false,true]});
   g.lip(box.first,duct.first,W,COVER);
  }
 }
 // Shark fin along the engine cover spine (small in 2026) and the T-camera on the roll hoop.
 g.plateX(0,[[.5,.955],[1.78,.65],[1.8,.58],[.5,.9]],.01,W,COVER);
 g.box(0,1.0,.16,.026,.03,.04,black,COLOR(.5));
 g.box(0,1.025,.16,.11,.024,.055,black,COLOR(.4,0,.6));

 // ---- Sidepods: high narrow inlets, deep undercut, steep downwash ramp to the floor ----
 for(const s of [-1,1]){
  const pod=g.loft([
   {z:-.50,x:.505*s,w:.35,wb:.2,top:.615,bot:.40,e:3.4,eb:2.6,dz:-.035},
   {z:-.40,x:.52*s,w:.40,wb:.2,top:.635,bot:.33,e:4,eb:2.4},
   {z:-.10,x:.525*s,w:.45,wb:.2,top:.632,bot:.20,e:4.2,eb:2.2},
   {z:.30,x:.525*s,w:.43,wb:.21,top:.59,bot:.13,e:4,eb:2.2},
   {z:.70,x:.465*s,w:.41,wb:.22,top:.52,bot:.11,e:3.6,eb:2.2},
   {z:1.05,x:.385*s,w:.35,wb:.22,top:.44,bot:.10,e:3.2,eb:2.2},
   {z:1.40,x:.285*s,w:.27,wb:.19,top:.36,bot:.10,e:3,eb:2.2},
   {z:1.72,x:.20*s,w:.20,top:.28,bot:.12,e:2.6},
  ],{seg:S(26,16,8),sub:S(3,2,1),c:W,m:POD,caps:far?true:[false,true]});
  if(!far){
   const duct=g.loft([
    {z:-.50,x:.505*s,w:.30,wb:.16,top:.597,bot:.418,e:3.4,eb:2.6,dz:-.035},
    {z:-.30,x:.51*s,w:.22,wb:.13,top:.575,bot:.45,e:3},
   ],{seg:S(26,16,8),sub:1,c:black,m:COLOR(.92),caps:[false,true]});
   g.lip(pod.first,duct.first,W,POD);
  }
 }

 // ---- Floor: carbon plate, edge wing, floor boards, plank and a smaller diffuser ----
 g.plateY([[-.30,-1.32],[.30,-1.32],[.60,-1.02],[.73,-.62],[.76,-.2],[.76,1.0],[.67,1.3],[-.67,1.3],[-.76,1.0],[-.76,-.2],[-.73,-.62],[-.60,-1.02]],.042,.064,carbon,FLOOR);
 g.plateY([[-.555,1.22],[.555,1.22],[.555,1.6],[-.555,1.6]],.042,.064,carbon,FLOOR);
 for(const s of [-1,1]){
  // Upturned floor edge and its forward fence.
  g.plateX(.758*s,[[-.62,.06],[1.02,.06],[1.02,.10],[.2,.115],[-.45,.10]],.012,carbon,FLOOR);
  if(!far){
   // Floor boards ahead of the sidepods (2026 in-wash boards), rounded leading edges.
   for(const [x,h,z0] of S([[.52,.27,-1.16],[.63,.235,-1.04]],[[.57,.25,-1.1]],[]))g.plateX(x*s,rounded([[z0,.06],[z0+.3,.06],[z0+.32,.1],[z0+.13,h],[z0+.05,h],[z0,.17]],.025,2),.008,carbon,FLOOR);
   g.box(0,.03,-.1,.30,.024,2.2,lin('#3a3128'),COLOR(.7));
  }
 }
 {
  // Diffuser: ramped roof between the rear tyres, side walls and two strakes.
  const roof=z=>.064+.205*smooth(1.22,2.0,z),N=S(5,3,1),v0=[];
  for(let k=0;k<=N;k++){const z=1.22+.8*k/N;v0.push([g.add([-.555,roof(z),z],[0,-1,0],carbon,FLOOR),g.add([.555,roof(z),z],[0,-1,0],carbon,FLOOR)]);}
  for(let k=0;k<N;k++)g.quad(v0[k][0],v0[k][1],v0[k+1][1],v0[k+1][0]);
  const wall=x=>{const p=[];for(let k=0;k<=N;k++){const z=1.22+.8*k/N;p.push([z,roof(z)+.004]);}p.push([2.02,.05],[1.22,.05]);return p;};
  for(const x of far?[-.555,.555]:[-.555,-.27,.27,.555])g.plateX(x,wall(x),.01,carbon,FLOOR);
  if(!far)g.box(0,roof(2.0)+.01,2.0,1.11,.012,.04,carbon,CARBON);
 }

 // ---- Front wing: full-span main plane, two active flaps (drop in straight mode), endplates ----
 {
  const tip=x=>smooth(.42,.92,Math.abs(x));
  // (the main plane in two halves at the centre line: a damaged car can lose either one, shaders.js)
  for(const s of [-1,1])g.wing({x0:s<0?-.925:0,x1:s<0?0:.925,z:-2.86,y:.07,chord:.34,aoa:.07,th:.06,yf:x=>.035*tip(x),zf:x=>.03*tip(x),cf:x=>1-.16*tip(x),af:x=>.1*tip(x),steps:S(9,4,2),c:W,m:FRONT});
  const flaps=[[-2.585,.13,.175,.30,4.14],[-2.455,.19,.135,.55,4.24]];
  for(const s of [-1,1])for(const [k,[z,y,ch,a,flag]] of flaps.entries()){
   if(far&&k===1)continue;
   const x0=s>0?.19+k*.02:-.915,x1=s>0?.915:-.19-k*.02;
   g.wing({x0,x1,z,y,chord:ch,aoa:a,th:.075,yf:x=>(.05+.03*k)*tip(x),zf:x=>.025*tip(x),cf:x=>1-.08*tip(x),af:x=>(.22+.1*k)*tip(x),steps:S(12,6,3),c:W,m:FRONT,hinge:{flag,at:0}});
  }
  for(const s of [-1,1]){
   g.plateX(.935*s,rounded([[-2.88,.03],[-2.28,.03],[-2.26,.27],[-2.34,.30],[-2.6,.26],[-2.88,.14]],.05,S(3,2,1)),.012,W,FRONT);
   // Flap adjusters and the footplate under each endplate.
   if(!far)g.plateY([[.875*s,-2.88],[.94*s,-2.88],[.94*s,-2.26],[.875*s,-2.32]],.026,.036,carbon,CARBON);
   if(hi)g.plateX(.22*s,[[-2.62,.10],[-2.36,.12],[-2.36,.27],[-2.47,.25],[-2.6,.16]],.008,carbon,CARBON);
  }
 }

 // ---- Rear wing: main plane + two flaps (opening as one pack about the top trailing edge) ----
 {
  const hinge=[.965,2.53];
  g.wing({x0:-.465,x1:.465,z:2.10,y:.715,chord:.27,aoa:.2,th:.11,camber:-.06,yf:x=>.012*(x/.465)**2,steps:S(10,6,3),c:W,m:REAR});
  g.wing({x0:-.465,x1:.465,z:2.335,y:.82,chord:.155,aoa:.55,th:.09,steps:S(10,6,3),c:W,m:REAR,hinge:{flag:5.42,at:hinge}});
  if(!far)g.wing({x0:-.465,x1:.465,z:2.45,y:.885,chord:.12,aoa:.85,th:.085,steps:S(10,6,3),c:W,m:REAR,hinge:{flag:5.42,at:hinge}});
  for(const s of [-1,1]){
   // Endplate: swept leading edge and a big rounded upper corner, as on the 2026 wings.
   g.plateX(.475*s,rounded([[2.10,.66],[2.25,.635],[2.58,.635],[2.62,.68],[2.625,.95],[2.575,.995],[2.27,.995],[2.12,.93],[2.08,.84]],.05,S(3,2,1)),.012,W,REAR);
   // LED rain-light strip on the endplate trailing edge.
   g.box(.475*s,.80,2.629,.018,.25,.008,W,LIGHT);
  }
  // Twin pylons straddling the exhaust, the actuator pod on top of the main plane.
  for(const s of far?[0]:[-1,1])g.plateX(.042*s,[[1.98,.40],[2.25,.40],[2.31,.75],[2.12,.765]],.016,carbon,CARBON);
  if(!far)g.loft([{z:2.17,w:.03,top:.805,bot:.775,e:2},{z:2.24,w:.05,top:.82,bot:.765,e:2.4},{z:2.36,w:.04,top:.835,bot:.785,e:2.2}],{seg:10,sub:2,c:carbon,m:CARBON});
 }

 // ---- Tail: the oval 2026 rear light on the crash structure, single central exhaust ----
 {const n=S(16,12,8),ov=[];for(let k=0;k<n;k++){const a=-2*Math.PI*k/n;ov.push([.05*Math.cos(a),.31+.026*Math.sin(a)]);}g.plateZ(2.448,ov,.012,W,LIGHT);}
 g.tube([[0,.475,1.96],[0,.485,2.15],[0,.50,2.31]],.047,.047,{sides:S(14,10,6),c:pipe,m:HEAT});
 if(!far)g.lathe([0,.50,2.31],[[.047,0],[.036,-.004],[.03,-.05]],{axis:'z',segs:S(14,10,6),c:black,m:COLOR(.95)});

 // ---- Halo: hoop around the helmet, centre pillar to the chassis ----
 {
  const hoop=[],n=S(16,10,6);
  hoop.push([-.30,.672,.17]);
  for(let k=0;k<=n;k++){
   const t=-2.1+4.2*k/n,y=.935-.04*(t/2.1)**2;
   hoop.push([.275*Math.sin(t),y,-.13-.40*Math.cos(t)]);
  }
  hoop.push([.30,.672,.17]);
  g.tube(hoop,.031,.022,{sides:S(12,8,5),c:W,m:PAINT});
  // Centre pillar: a slim teardrop fairing seen edge-on from the cockpit.
  g.tube([[0,.655,-.82],[0,.76,-.73],[0,.865,-.62],[0,.928,-.545]],.019,.03,{sides:S(12,8,5),c:W,m:PAINT,up:[1,0,0],scale:[1.25,1.05,.95,.9]});
 }

 // ---- Cockpit: dark tub, padded rim, headrest ----
 g.loft([{z:-.58,w:.28,top:.676,bot:.66,e:2.2},{z:-.42,w:.42,top:.676,bot:.66,e:2.8},{z:.0,w:.46,top:.676,bot:.66,e:3},{z:.12,w:.40,top:.676,bot:.66,e:2.6}],{seg:S(18,12,8),sub:S(2,1,1),c:black,m:COLOR(.9)});
 if(!far){
  const rim=[],n=S(28,16,10);
  for(let k=0;k<=n;k++){const t=2*Math.PI*k/n,c=Math.cos(t);rim.push([.228*Math.sin(t)*(1-.22*Math.max(0,c)),.682,-.22-.36*c]);}
  g.tube(rim,.018,.014,{sides:S(8,6,4),c:pad,m:COLOR(.75)});
  for(const s of [-1,1])g.loft([{z:-.32,x:.185*s,w:.07,top:.75,bot:.66,e:2.6},{z:-.1,x:.19*s,w:.085,top:.79,bot:.66,e:3},{z:.08,x:.17*s,w:.08,top:.80,bot:.66,e:3}],{seg:S(12,8,6),sub:S(2,1,1),c:pad,m:COLOR(.8)});
  g.loft([{z:.02,w:.30,top:.83,bot:.66,e:3},{z:.11,w:.30,top:.86,bot:.66,e:3.2}],{seg:S(14,10,6),sub:1,c:pad,m:COLOR(.8)});
 }

 // ---- Driver (hidden for the cockpit camera): helmet, visor, HANS collar and shoulders ----
 {
  const hc=[0,.80,-.17],e=[0,.80,-.17,FLAG.DRIVER];
  g.lathe(hc,[[.10,-.14],[.125,-.10],[.137,-.04],[.14,.01],[.133,.06],[.112,.10],[.07,.132],[0,.143]],{axis:'y',segs:S(22,14,7),c:W,m:HELMET,e});
  if(!far){
   g.lathe(hc,[[.141,-.032],[.1435,.0],[.139,.036]],{axis:'y',segs:S(14,8,6),a0:Math.PI-1.05,a1:Math.PI+1.05,c:lens,m:GLASS,closed:false,e});
   g.loft([{z:-.25,w:.24,top:.72,bot:.66,e:2.6},{z:-.12,w:.36,top:.745,bot:.66,e:3},{z:.0,w:.34,top:.74,bot:.66,e:3}],{seg:S(14,10,6),sub:1,c:pad,m:COLOR(.85),e});
  }
 }

 // ---- Steering wheel (turns with the steering input): grips, display, shift lights, rotaries ----
 if(!far){
  const c=[0,.695,-.50],e=[...c,FLAG.STEERING];
  g.plateZ(-.50,rounded([[-.105,.636],[.105,.636],[.12,.668],[.12,.732],[.094,.758],[-.094,.758],[-.12,.732],[-.12,.668]],.02,2),.03,carbon,CARBON,e);
  // Moulded rubber grips, wider at the hands, and the shift paddles behind them.
  for(const s of [-1,1]){
   g.tube([[.122*s,.636,-.496],[.134*s,.665,-.49],[.137*s,.695,-.488],[.134*s,.725,-.49],[.122*s,.754,-.496]],.022,.024,{sides:S(10,6,4),c:pad,m:COLOR(.92),e,scale:[.8,1,1.08,1,.8]});
   const pd=[[.03,.66],[.15,.672],[.158,.7],[.03,.712]];
   g.plateZ(-.522,s>0?pd:pd.map(([x,y])=>[-x,y]).reverse(),.004,carbon,CARBON,e);
  }
  // Display (wider, ~5 inch) and the shift-light strip above it.
  g.plateZ(-.4835,[[-.05,.676],[.05,.676],[.05,.728],[-.05,.728]],.002,W,SCREEN,e);
  g.plateZ(-.4835,[[-.075,.737],[.075,.737],[.075,.747],[-.075,.747]],.002,W,SCREEN,e);
  if(hi){
   for(const [x,y,col] of [[-.083,.712,'#d9252b'],[.083,.712,'#f2c200'],[-.083,.69,'#2a7de1'],[.083,.69,'#f6f7fa'],[-.06,.66,'#30c060'],[.06,.66,'#ff7a00'],[-.098,.73,'#f6f7fa'],[.098,.73,'#30c060']])
    g.lathe([x,y,-.486],[[.008,0],[.0072,.007],[0,.009]],{axis:'z',segs:8,c:lin(col),m:COLOR(.4,0,.5),e});
   // Rotary switches with a white index, two big thumb wheels at the bottom.
   for(const [x,y,r] of [[-.032,.654,.011],[0,.652,.011],[.032,.654,.011],[-.098,.672,.009],[.098,.672,.009]]){
    g.lathe([x,y,-.485],[[r,0],[r,.012],[r*.85,.016],[0,.016]],{axis:'z',segs:10,c:lin('#2b2e33'),m:METAL,e});
    g.box(x,y+r*.55,-.4685,.0025,r*.8,.002,W,COLOR(.5),e);
   }
  }
  g.tube([[0,.68,-.52],[0,.64,-.78]],.018,.018,{sides:6,c:carbon,m:CARBON});
 }

 // ---- Mirrors on carbon stalks, nose cameras, pitot ----
 if(!far)for(const s of [-1,1]){
  g.tube([[.30*s,.645,-.66],[.39*s,.69,-.645],[.45*s,.712,-.635]],.011,.008,{sides:6,c:carbon,m:CARBON});
  g.loft([{z:-.70,x:.505*s,w:.10,top:.732,bot:.708,e:2.2},{z:-.665,x:.505*s,w:.15,top:.75,bot:.69,e:2.8},{z:-.615,x:.505*s,w:.16,top:.752,bot:.688,e:3.4}],{seg:S(14,10,6),sub:S(2,1,1),c:W,m:PAINT});
  g.plateZ(-.613,[[.432*s,.694],[.578*s,.694],[.578*s,.746],[.432*s,.746]],.003,[.9,.9,.9],MIRROR);
  if(hi){g.box(.105*s,.34,-2.06,.03,.032,.09,black,COLOR(.5,0,.5));}
 }
 if(hi)g.tube([[0,.205,-2.78],[0,.21,-3.02]],.005,.005,{sides:5,c:steel,m:METAL});

 // ---- Suspension: aerofoil-section wishbones, push/pull rods, track rods, driveshafts; the inner
 // ends sit on the nose and gearbox surfaces ----
 const arm=(a,b)=>g.tube([a,b],.028,.010,{sides:S(8,6,4),c:carbon,m:ARM});
 for(const s of [-1,1]){
  const fu=[.63*s,.47,zf],fl=[.655*s,.19,zf],ru=[.59*s,.50,zr],rl=[.61*s,.18,zr];
  arm(fu,[.115*s,.385,zf-.32]);arm(fu,[.165*s,.5,zf+.25]);
  arm(fl,[.11*s,.19,zf-.36]);arm(fl,[.14*s,.17,zf+.30]);
  arm(ru,[.14*s,.47,zr-.32]);arm(ru,[.13*s,.47,zr+.18]);
  arm(rl,[.13*s,.19,zr-.38]);arm(rl,[.12*s,.20,zr+.22]);
  if(!far){
   arm([.61*s,.22,zf+.03],[.15*s,.47,zf+.18]);
   arm([.65*s,.30,zf-.15],[.13*s,.30,zf-.17]);
   arm([.57*s,.46,zr-.02],[.15*s,.24,zr-.22]);
   arm([.61*s,.26,zr+.15],[.12*s,.26,zr+.17]);
   g.tube([[.10*s,.34,zr],[.58*s,.345,zr]],.024,.024,{sides:S(8,6,4),c:steel,m:DARKMETAL});
  }
  // Uprights with their brake-duct inlets just inboard of each wheel.
  g.lathe([.60*s,Rf,zf],[[.13,-.045*s],[.165,-.03*s],[.168,.03*s],[.15,.05*s]],{segs:S(16,10,6),c:carbon,m:CARBON});
  g.lathe([.56*s,Rr,zr],[[.13,-.05*s],[.165,-.03*s],[.168,.04*s],[.15,.06*s]],{segs:S(16,10,6),c:carbon,m:CARBON});
  if(!far){
   g.box(.60*s,.22,zf-.17,.06,.08,.06,carbon,CARBON);
   g.plateX(.524*s,rounded([[zr-.30,.13],[zr+.30,.13],[zr+.32,.42],[zr+.18,.55],[zr-.24,.55],[zr-.32,.40]],.05,2),.012,carbon,CARBON);
  }
  if(hi){
   for(const y of [.58,.63])g.wing({x0:Math.min(.48*s,.58*s),x1:Math.max(.48*s,.58*s),z:zr+.02,y,chord:.16,aoa:.35,th:.08,steps:2,c:carbon,m:CARBON});
  }
 }

 // ---- Wheels: 2026 tyres on open 18-inch rims (the wheel covers are gone): ten forged spokes,
 // the brake disc and its drum behind them. Pivot in the vertex extras; sub-flag .1 marks the
 // spokes and .2 the motion-blurred disc the shader swaps in for them as the wheel speeds up.
 const prof=[[.236,-.135],[.256,-.149],[.286,-.156],[.316,-.151],[.337,-.137],[.3485,-.114],[.3525,-.07],[.3525,0],[.3525,.07],[.3485,.114],[.337,.137],[.316,.151],[.286,.156],[.256,.149],[.236,.135]];
 const farProf=[[.236,-.13],[.3,-.155],[.345,-.12],[.3525,0],[.345,.12],[.3,.155],[.236,.13]];
 const rimC=lin('#33363b'),RIM=[K.METAL,.34,.75,.5],LIP=[K.METAL,.22,1,0];
 const tyre=(x,z,R,tw,flag,front)=>{
  const e=[x,R,z,flag],s=Math.sign(x),h=tw/2,segs=S(40,22,10),q=h/.14;
  // Bead stays at the rim (18 inch), sidewall and tread scale with the tyre.
  const pr=(far?farProf:prof).map(([r,o])=>[r<.24?r:.236+(r-.236)*(R-.236)/(.3525-.236),o*q]);
  g.lathe([x,R,z],pr,{segs,c:tire,m:RUBBER,e});
  const rim=.232,f=s*(h+.004),P=(r,a,o)=>[x+o,R+Math.cos(a)*r,z+Math.sin(a)*r];
  // Far: a dished disc in the blurred-spoke colours.
  if(far){g.lathe([x,R,z],[[rim+.006,f-s*.004],[.2,f-s*.03],[0,f-s*.05]],{segs:8,c:lin('#2a2c30'),m:RIM,e});g.lathe([x,R,z],[[rim,-f+s*.02],[0,-f+s*.05]],{segs:6,c:carbon,m:COLOR(.7),e});return;}
  const n=S(32,18,8);
  // Machined flange, then the dark barrel back to the inner bead.
  g.lathe([x,R,z],[[rim+.007,f-s*.003],[rim,f-s*.012],[rim-.01,f-s*.02]],{segs:n,c:lin('#aeb3ba'),m:LIP,e});
  g.lathe([x,R,z],[[rim-.01,f-s*.02],[rim-.014,f-s*.05],[rim-.016,-f+s*.03]],{segs:n,c:rimC,m:RIM,e});
  g.lathe([x,R,z],[[rim-.016,-f+s*.03],[.18,-f+s*.045]],{segs:n,c:carbon,m:COLOR(.7),e});
  // Brake drum (carbon duct cover) and the carbon-ceramic disc it shrouds; the disc glows when hot.
  const od=-s*.03,dr=front?.164:.14;
  g.lathe([x,R,z],[[.18,-f+s*.045],[.176,od-s*.01],[.176,od+s*.022]],{segs:S(24,14,8),c:lin('#202226'),m:COLOR(.62,0,.2),e});
  g.lathe([x,R,z],[[.176,od-s*.024],[0,od-s*.024]],{segs:S(24,14,8),c:lin('#16171a'),m:COLOR(.7),e});
  g.lathe([x,R,z],[[.1,od+s*.017],[dr,od+s*.017],[dr+.003,od],[dr,od-s*.017]],{segs:S(28,16,8),c:lin('#3b3d41'),m:[K.DISC,.75,0,0],e});
  // Ten spokes, dished towards the hub, and the hub with its wheel nut.
  const es=[x,R,z,flag+.1],eb=[x,R,z,flag+.2],oh=f-s*.07,orr=f-s*.022;
  for(let j=0;j<10;j++){
   const a=j*Math.PI/5,w0=.023,w1=.017,r0=.048,r1=.226,t=.02;
   const A=[P(r0,a-w0/r0,oh),P(r0,a+w0/r0,oh),P(r1,a+w1/r1,orr),P(r1,a-w1/r1,orr)];
   const B=A.map(p=>[p[0]-s*t,p[1],p[2]]);
   face(A,es);face([B[1],B[0],B[3],B[2]],es);face([A[0],B[0],B[1],A[1]].reverse(),es);face([A[1],B[1],B[2],A[2]],es);face([A[3],B[3],B[0],A[0]],es);
  }
  g.lathe([x,R,z],[[.226,orr],[.14,f-s*.045],[.06,oh+s*.004],[0,oh]],{segs:S(24,14,8),c:lin('#25272b'),m:[K.BLUR,.45,.5,.4],e:eb});
  g.lathe([x,R,z],[[.062,oh],[.05,oh+s*.012],[.036,f-s*.04],[.032,f-s*.02],[0,f-s*.018]],{segs:S(14,10,6),c:rimC,m:RIM,e});
  if(hi)g.lathe([x,R,z],[[.03,f-s*.019],[.026,f-s*.008],[.0,f-s*.006]],{segs:6,c:W,m:ACCENT,e});
 };
 // A flat-shaded quad (spoke faces), normal from its winding.
 function face(Q,e){
  const [a,b,,d]=Q,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
  let nn=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...nn)||1;nn=nn.map(c=>c/l);
  g.quad(...Q.map(p=>g.add(p,nn,rimC,RIM,e)));
 }
 for(const s of [-1,1]){tyre(.785*s,zf,Rf,.28,FLAG.FRONT_WHEEL,true);tyre(.74*s,zr,Rr,.375,FLAG.REAR_WHEEL,false);}
 return g.arrays();
}

// Paint is shaded under the existing clearcoat, not layered over the lit image.
export function livery(team){
 const spec=LIVERIES[team.model];
 return {spec,main:lin(spec.main),accent:lin(spec.secondary),trim:lin(spec.trim),
  front:lin(spec.front),wing:lin(spec.wing),finish:[spec.rough,spec.metal],
  helmet:spec.helmet.map(lin),tyre:lin(COMPOUNDS[spec.id%3])};
}
