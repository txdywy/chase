// The fastback Dodge of the 100% castings: the hand-drawn body of the 1967 car (road05e.js) in the plain trim of this
// pair: a red line round each tyre, plated five-slot wheels, tan seats, no plate, no mirrors, no lamps let into the flanks.
// From photographs of the two B2279 castings (both sides, three-quarter view). No scans or third-party meshes.
import {SHAPES05E,features05e} from './road05e.js?v=1';
import {parts26} from './road26f.js?v=3';
import {axleEnds,sift,slotted,tidy} from './road100-fine.js?v=1';

export const charger67Shape={...SHAPES05E.charger67,trimming:['#bea07e','#a98a68',true]};
export const charger67Wheel=slotted;
export function charger67Feature(kit){
 const donor=features05e(kit).charger67,{hoop}=parts26(kit);
 return ctx=>{
  const start=ctx.g.i.length,first=ctx.g.n;
  donor(ctx);
  sift(ctx,start,p=>p.every(([x,y,d])=>x<.14&&y>.33&&y<.43&&d>4.95)||p.every(([x,y,d])=>x>.795&&y>.855&&d>1.70&&d<1.86)
   ||p.every(([x,y,d])=>x>.7&&(d>.15&&d<.42&&y>.525&&y<.605||d>4.75&&d<5.10&&y>.54&&y<.615)));
  axleEnds(ctx,kit,hoop);tidy(ctx,first);
 };
}
