// Procedural open-wheel race car, authored from generic 2026-era proportions
// (3.4 m wheelbase, 1.9 m width, 18-inch wheels, halo). Shared chassis geometry.
// Local frame: x right, y up, -z forward. One mesh serves every car; the livery is painted
// in the shader from team colours, so all cars share these buffers.
import {Geo,lin} from './mesh.js?v=3';
import {LIVERIES} from './liveries.js?v=1';

// material: [kind, roughness, metalness, clearcoat]
export const K={PAINT:0,ACCENT:1,CARBON:2,RUBBER:3,METAL:4,GLASS:5,LIGHT:6,COLOR:7,POD:8,REAR:9,FRONT:10,COVER:11};
const PAINT=[K.PAINT,.3,0,1],ACCENT=[K.ACCENT,.3,0,1],CARBON=[K.CARBON,.36,0,.75],RUBBER=[K.RUBBER,.82,0,0];
const POD=[K.POD,.3,0,1],REAR=[K.REAR,.3,0,1],FRONT=[K.FRONT,.3,0,1],COVER=[K.COVER,.3,0,1];
const METAL=[K.METAL,.3,1,0],DARKMETAL=[K.METAL,.42,.85,0],MIRROR=[K.METAL,.04,1,0],GLASS=[K.GLASS,.05,0,1],LIGHT=[K.LIGHT,.4,0,0];
const COLOR=(r,mt=0,cc=0)=>[K.COLOR,r,mt,cc];
const W=[1,1,1],black=lin('#121316'),steel=lin('#9aa1aa'),dark=lin('#2b2e33'),tire=lin('#18191b'),stripe=lin('#f2c200'),lens=lin('#1a1e26');

export const DIM={wheelbase:3.4,front:-1.72,rear:1.68,radius:.36,length:5.36,width:1.9};
export function buildCar(detail=1){
 const g=new Geo(),hi=detail>0,far=detail<0,seg=hi?22:far?8:12,sub=hi?3:far?1:2;
 const {front:zf,rear:zr,radius:R}=DIM;

 // Chassis: nose, monocoque, engine cover and crash structure in one smooth loft.
 g.loft([
  {z:-2.62,w:.13,top:.29,bot:.19,e:2.2},
  {z:-2.36,w:.23,top:.37,bot:.17,e:2.4},
  {z:-2.0,w:.31,top:.46,bot:.16,e:2.6},
  {z:-1.66,w:.40,top:.55,bot:.15,e:2.8},
  {z:-1.25,w:.52,top:.63,bot:.13,e:3},
  {z:-0.85,w:.64,top:.69,bot:.11,e:3.2},
  {z:-0.5,w:.74,top:.70,bot:.10,e:3.4},
  {z:-0.15,w:.80,top:.65,bot:.10,e:3.6},
  {z:0.25,w:.80,top:.66,bot:.10,e:3.6},
  {z:0.6,w:.72,top:.73,bot:.11,e:3.4},
  {z:1.05,w:.56,top:.70,bot:.13,e:3.2},
  {z:1.5,w:.38,top:.60,bot:.17,e:3},
  {z:1.95,w:.24,top:.48,bot:.22,e:2.8},
  {z:2.3,w:.16,top:.39,bot:.25,e:2.6},
  {z:2.44,w:.13,top:.35,bot:.27,e:2.4},
 ],{seg,sub,c:W,m:PAINT});
 // Airbox and roll hoop above the driver, sloping into the engine cover.
 g.loft([
  {z:.02,w:.25,top:.97,bot:.66,e:2.6},
  {z:.28,w:.31,top:1.0,bot:.66,e:2.8},
  {z:.62,w:.24,top:.93,bot:.66,e:2.8},
  {z:1.1,w:.15,top:.78,bot:.62,e:2.6},
  {z:1.62,w:.08,top:.63,bot:.55,e:2.4},
 ],{seg:hi?16:far?7:10,sub,c:W,m:COVER});
 // Intake mouth and the cockpit opening.
 g.loft([{z:.012,w:.17,top:.95,bot:.80,e:2.6},{z:.06,w:.17,top:.95,bot:.80,e:2.6}],{seg:12,sub:1,c:black,m:COLOR(.7)});
 g.loft([{z:-.52,w:.36,top:.668,bot:.62,e:2.2},{z:-.3,w:.52,top:.665,bot:.62,e:2.6},{z:.08,w:.56,top:.672,bot:.62,e:2.8},{z:.3,w:.36,top:.69,bot:.62,e:2.2}],{seg:16,sub:2,c:black,m:COLOR(.85)});
 // Shark fin and engine cover spine.
 g.plateX(0,[[.62,.93],[1.75,.70],[1.82,.55],[.62,.86]],.012,W,COVER);

 // Sidepods with a deep undercut and coke-bottle taper, plus their dark inlets.
 for(const s of [-1,1]){
  g.loft([
   {z:-.52,x:.50*s,w:.33,top:.60,bot:.24,e:3.4},
   {z:-.25,x:.54*s,w:.40,top:.63,bot:.20,e:3.6},
   {z:.3,x:.55*s,w:.41,top:.58,bot:.15,e:3.4},
   {z:.9,x:.48*s,w:.33,top:.49,bot:.13,e:3.2},
   {z:1.4,x:.36*s,w:.22,top:.39,bot:.14,e:3},
   {z:1.78,x:.24*s,w:.11,top:.30,bot:.16,e:2.6},
  ],{seg:hi?18:far?7:10,sub,c:W,m:POD});
  g.loft([{z:-.535,x:.50*s,w:.25,top:.56,bot:.30,e:3.2},{z:-.49,x:.50*s,w:.25,top:.56,bot:.30,e:3.2}],{seg:12,sub:1,c:black,m:COLOR(.8)});
 }

 // Floor, edge wings, plank and the diffuser tunnels.
 g.plateY([[-.30,-1.30],[.30,-1.30],[.66,-.9],[.80,-.4],[.80,1.05],[.70,1.40],[.54,1.62],[-.54,1.62],[-.70,1.40],[-.80,1.05],[-.80,-.4],[-.66,-.9]],.045,.07,dark,CARBON);
 for(const s of [-1,1]){
  g.box(.79*s,.10,.32,.025,.07,1.4,dark,CARBON);
  if(hi)for(const x of [.22,.36])g.box(x*s,.13,-1.12,.012,.13,.38,dark,CARBON);
 }
 // Diffuser: a ramped roof, side walls and strakes.
 {
  const roof=(x,z)=>.07+.30*Math.max(0,(z-1.25)/1.0);
  g.quad(g.add([-.5,roof(0,1.25),1.25],[0,-1,0],dark,CARBON),g.add([.5,roof(0,1.25),1.25],[0,-1,0],dark,CARBON),g.add([.5,roof(0,2.25),2.25],[0,-1,0],dark,CARBON),g.add([-.5,roof(0,2.25),2.25],[0,-1,0],dark,CARBON));
  for(const x of hi?[-.5,-.32,-.15,.15,.32,.5]:[-.5,.5])g.plateX(x,[[1.25,.05],[2.25,.05],[2.25,roof(0,2.25)],[1.25,roof(0,1.25)]],.012,dark,CARBON);
 }

 // Front wing: main plane plus three flaps that rise and steepen outboard, endplates.
 const tip=x=>{const t=Math.min(1,Math.max(0,(Math.abs(x)-.5)/.45));return t*t*(3-2*t);};
 // Each half carries its side in the vertex extras (x = -1 / +1), so a damaged car can lose one.
 for(const s of [-1,1])g.wing({x0:s<0?-.94:0,x1:s<0?0:.94,z:-2.78,y:.075,chord:.33,aoa:.05,th:.07,yf:x=>.05*tip(x),cf:x=>1-.12*tip(x),steps:hi?6:3,c:W,m:FRONT,e:[s,0,0,0]});
 const flaps=[[-2.50,.125,.17,.32],[-2.385,.18,.15,.52],[-2.285,.235,.12,.75]];
 for(const s of [-1,1])for(const [k,[z,y,ch,a]] of flaps.entries()){
  if(!hi&&k===2||far&&k===1)continue;
  const x0=s>0?.24+k*.03:-.93,x1=s>0?.93:-.24-k*.03;
  g.wing({x0,x1,z,y,chord:ch,aoa:a,th:.08,yf:x=>.06*tip(x),cf:x=>1+.15*tip(x),zf:x=>-.04*tip(x),steps:hi?8:4,c:W,m:FRONT,e:[s,0,0,0]});
 }
 for(const s of [-1,1])g.plateX(.955*s,[[-2.80,.05],[-2.16,.05],[-2.12,.34],[-2.50,.37],[-2.80,.22]],.014,W,FRONT,[s,0,0,0]);

 // Rear wing: main plane, upper flap, endplates, swan-neck pylon, actuator pod.
 g.wing({x0:-.51,x1:.51,z:2.10,y:.83,chord:.30,aoa:.16,th:.11,camber:-.06,steps:hi?8:4,c:W,m:REAR});
 g.wing({x0:-.51,x1:.51,z:2.33,y:.95,chord:.21,aoa:.52,th:.09,steps:hi?8:4,c:W,m:REAR});
 for(const s of [-1,1])g.plateX(.525*s,[[2.0,.40],[2.6,.58],[2.62,1.04],[2.08,1.02],[2.0,.70]],.014,W,ACCENT);
 g.plateX(0,[[2.08,.30],[2.30,.32],[2.36,.84],[2.18,.86]],.022,dark,CARBON);
 g.box(0,1.0,2.34,.05,.06,.12,dark,CARBON);

 // Crash structure tail: rain light and exhaust.
 g.box(0,.31,2.452,.13,.05,.012,W,LIGHT);
 g.tube([[0,.50,1.95],[0,.51,2.30]],.042,.042,{sides:hi?12:8,c:steel,m:METAL});
 g.lathe([0,.51,2.30],[[.034,0],[.02,-.03],[0,-.04]],{axis:'z',segs:hi?12:8,c:black,m:COLOR(.9)});

 // Halo: centre pillar and hoop down to the mounts behind the cockpit.
 {
  const hoop=[];
  for(let k=0;k<=14;k++){
   const t=-2.15+4.3*k/14,y=.91-.045*Math.min(1,(t/1.9)**2);
   hoop.push([.28*Math.sin(t),y,-.05-.37*Math.cos(t)]);
  }
  hoop.unshift([-.30,.67,.24]);hoop.push([.30,.67,.24]);
  g.tube(hoop,.032,.022,{sides:hi?10:6,c:W,m:PAINT});
  g.tube([[0,.66,-.66],[0,.79,-.58],[0,.885,-.45],[0,.905,-.40]],.026,.03,{sides:hi?10:6,c:W,m:PAINT,up:[1,0,0]});
 }

 // Driver helmet with a dark visor and headrest pads.
 g.lathe([0,.79,-.02],[[0,-.15],[.085,-.135],[.128,-.07],[.138,.0],[.124,.08],[.07,.135],[0,.15]],{axis:'z',segs:hi?18:far?7:10,c:W,m:ACCENT});
 if(hi)g.lathe([0,.79,-.02],[[.128,-.025],[.1405,.006],[.134,.04]],{axis:'y',segs:10,a0:Math.PI-.95,a1:Math.PI+.95,c:lens,m:GLASS,closed:false});
 for(const s of [-1,1])g.box(.24*s,.70,.14,.12,.09,.34,W,ACCENT);

 // Mirrors on stalks, T-camera pod, pitot probe, nose cameras.
 if(hi)for(const s of [-1,1]){
  g.tube([[.36*s,.62,-.36],[.47*s,.70,-.40]],.012,.012,{sides:6,c:dark,m:CARBON});
  g.loft([{z:-.47,x:.54*s,w:.15,top:.75,bot:.69,e:2.8},{z:-.38,x:.54*s,w:.16,top:.755,bot:.685,e:3}],{seg:12,sub:2,c:W,m:PAINT,caps:true});
  g.plateZ(-.374,[[.47*s,.695],[.61*s,.695],[.61*s,.748],[.47*s,.748]].map(([x,y])=>[x,y]),.004,[.9,.9,.9],MIRROR);
  g.box(.16*s,.41,-2.32,.03,.03,.09,black,COLOR(.5));
 }
 g.box(0,1.015,.22,.09,.045,.13,W,ACCENT);
 if(hi)g.tube([[0,.28,-2.62],[0,.29,-2.95]],.006,.006,{sides:5,c:steel,m:METAL});

 // Suspension: carbon-wrapped wishbones, push/pull rods, track rods, driveshafts.
 const arm=(a,b)=>g.tube([a,b],.028,.011,{sides:hi?8:5,c:dark,m:CARBON});
 for(const s of [-1,1]){
  const fu=[.70*s,.50,zf],fl=[.70*s,.21,zf],ru=[.66*s,.52,zr],rl=[.66*s,.20,zr];
  arm(fu,[.17*s,.50,zf-.28]);arm(fu,[.17*s,.52,zf+.24]);
  arm(fl,[.14*s,.22,zf-.34]);arm(fl,[.14*s,.21,zf+.30]);
  arm([.68*s,.24,zf+.02],[.16*s,.57,zf+.12]);
  arm([.71*s,.30,zf-.17],[.16*s,.30,zf-.20]);
  arm(ru,[.13*s,.48,zr-.30]);arm(ru,[.13*s,.48,zr+.20]);
  arm(rl,[.12*s,.22,zr-.36]);arm(rl,[.12*s,.22,zr+.24]);
  arm([.66*s,.48,zr-.04],[.14*s,.26,zr-.20]);
  g.tube([[.12*s,.34,zr],[.6*s,.36,zr]],.024,.024,{sides:hi?8:5,c:steel,m:DARKMETAL});
  g.box(.58*s,.36,zf,.10,.30,.32,dark,CARBON);
  g.box(.56*s,.36,zr,.12,.32,.36,dark,CARBON);
 }

 // Wheels: pivot stored in the vertex extras (flag 2 = steered front, 1 = rear).
 const tyre=(x,z,w,flag)=>{
  const e=[x,R,z,flag],s=Math.sign(x),h=w/2,Rr=.235,segs=hi?30:far?10:16;
  const side=far?[[Rr+.004,-h+.02],[R-.05,-h-.01],[R,-h+.04],[R,h-.04],[R-.05,h+.01],[Rr+.004,h-.02]]
   :[[Rr+.004,-h+.02],[Rr+.03,-h-.004],[R-.07,-h-.013],[R-.02,-h+.002],[R-.002,-h+.03],[R,0],[R-.002,h-.03],[R-.02,h-.002],[R-.07,h+.013],[Rr+.03,h+.004],[Rr+.004,h-.02]];
  g.lathe([x,R,z],side,{segs,c:tire,m:RUBBER,e});
  if(hi)for(const side of [-1,1])g.lathe([x,R,z],[[.302,side*(h+.0125)],[.318,side*(h+.0105)]],{segs,c:stripe,m:COLOR(.5),e});
  // Aero wheel cover, a bright rim lip and the inner face.
  g.lathe([x,R,z],[[Rr+.003,s*(h-.018)],[.215,s*(h-.03)],[.12,s*(h-.045)],[.035,s*(h-.05)],[0,s*(h-.052)]],{segs:hi?24:far?8:12,c:lin('#2a2d33'),m:[K.METAL,.38,.7,.4],e});
  g.lathe([x,R,z],[[Rr+.006,s*(h-.012)],[Rr-.012,s*(h-.028)]],{segs:hi?24:far?8:12,c:lin('#c9ced4'),m:METAL,e});
  g.lathe([x,R,z],[[Rr,-s*(h-.03)],[0,-s*(h-.05)]],{segs:far?8:12,c:dark,m:COLOR(.7),e});
  // Spoke windows that show the wheel turning, and the wheel nut.
  if(hi)for(let k=0;k<5;k++){
   const a=k*2*Math.PI/5,y=R+Math.cos(a)*.15,zz=z+Math.sin(a)*.15,o=x+s*(h-.033);
   g.box(o,y,zz,.006,.045,.045,lin("#0d0e10"),COLOR(.6),e);
  }
  g.lathe([x,R,z],[[.04,s*(h-.045)],[.035,s*(h-.02)],[0,s*(h-.015)]],{segs:hi?10:6,c:W,m:ACCENT,e});
 };
 for(const s of [-1,1]){tyre(.80*s,zf,.30,2);tyre(.775*s,zr,.37,1);}
 return g.arrays();
}

// Paint is shaded under the existing clearcoat, not layered over the lit image.
export function livery(team){
 const spec=LIVERIES[team.model];
 return {spec,main:lin(spec.main),accent:lin(spec.secondary),trim:lin(spec.trim),
  front:lin(spec.front),wing:lin(spec.wing),finish:[spec.rough,spec.metal]};
}
