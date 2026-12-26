// Puts castings of the 100% series on hand-drawn bodies that the garage already has, in the trim of the casting: each entry names the
// file and the car it starts from, what of that car to leave out, what to add, and the shape and wheels that differ. The licence
// plates of the donors always go; the ends of the steel axles show in the wheels, as they do on the models.
import {parts26} from './road26f.js?v=3';
import {axleEnds,sift,tidy} from './road100-fine.js?v=1';

// All corners of a triangle inside [x0, x1, y0, y1, d0, d1]: across, height, distance from the nose.
export const inside=([a,b,c,e,f,h])=>p=>p.every(([x,y,d])=>x>=a&&x<=b&&y>=c&&y<=e&&d>=f&&d<=h);

// groups: [{pack, car, shape, wheel, drop(points, colour and material, kit), after(ctx, kit, tools, first new vertex), bay(ctx, kit, api): what stands
// in the open bay, or on its lid, and is drawn there once the lid has been cut free, hinge: [flag, across, height, distance] in place of the donor's, cars:{key:{the same, open}}}]
export function donorPack(groups){
 const shapes={},wheels={},list=[];
 for(const {pack,car,cars,...all} of groups)for(const key in cars){
  const own=cars[key],base=pack.shapes[car];
  shapes[key]={...base,...all.shape,...own.shape,cabin:{...base.cabin,...all.shape?.cabin,...own.shape?.cabin}};
  wheels[key]={...pack.wheels[car],...all.wheel,...own.wheel};
  list.push({key,pack,car,drops:[all.drop,own.drop].filter(Boolean),afters:[all.after,own.after].filter(Boolean),open:own.open,bay:own.bay||all.bay,hinge:own.hinge||all.hinge});
 }
 const features=kit=>{
  const tools=parts26(kit),made=new Map(),of=pack=>made.get(pack)||made.set(pack,pack.features(kit)).get(pack);
  return Object.fromEntries(list.map(e=>[e.key,ctx=>{
   const {g}=ctx,start=g.i.length,first=g.n,box=g.box,plates=[];
   g.box=(...a)=>{if(a[0]===0&&a[5]===.012)plates.push([a[1],a[2]-ctx.G.z0,a[3]/2+.01,a[4]/2+.01]);return box.apply(g,a);};
   try{of(e.pack)[e.car](ctx);}finally{delete g.box;}
   // (some donors remember where their tail lies in the list of triangles)
   const tail=Array.isArray(ctx.tail)&&ctx.tail.every(m=>m>=start&&m%3===0)?ctx.tail:null;let seen=start;const gone=tail?.map(()=>0);
   sift(ctx,start,(p,c)=>{const out=plates.some(([y,d,w,h])=>p.every(q=>q[0]<w&&Math.abs(q[1]-y)<h&&Math.abs(q[2]-d)<.03))||e.drops.some(f=>f(p,c,kit));if(out&&tail)tail.forEach((m,j)=>{if(seen<m)gone[j]+=3;});seen+=3;return out;});if(tail)ctx.tail=tail.map((m,j)=>m-gone[j]);
   for(const f of e.afters)f(ctx,kit,tools,first);
   axleEnds(ctx,kit,tools.hoop);tidy(ctx,first);
  }]));
 };
 const openers=(kit,api)=>Object.fromEntries(list.filter(e=>e.open).map(e=>{const H=e.hinge,use=H?{...api,lid:(c,p,o)=>api.lid(c,p,{...o,hinge:H}),moving:(c,h,f)=>api.moving(c,H,f)}:api,run=e.pack.openers(kit,use)[e.car];return [e.key,e.bay?(ctx,parts)=>{run(ctx,parts);e.bay(ctx,kit,api);}:run];}));
 return {shapes,wheels,features,openers};
}
