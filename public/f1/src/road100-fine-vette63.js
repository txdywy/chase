// The split-window coupe of the 100% castings: the hand-drawn body of the 1963 car (road04.js) in the trim of this
// racing pair: black tyres, plated five-slot wheels, no plate and no mirrors.
// From photographs of the two B2267 castings (both sides, three-quarter view). No scans or third-party meshes.
import {SHAPES04,features04} from './road04.js?v=1';
import {parts26} from './road26f.js?v=3';
import {alike,axleEnds,recoat,sift,slotted,tidy} from './road100-fine.js?v=1';

export const vette63Shape={...SHAPES04.vette63,trimming:['#1d1f22','#1d1f22',true]};
export const vette63Wheel=slotted;
export function vette63Feature(kit){
 const donor=features04(kit).vette63,{hoop}=parts26(kit),deep=[.004,.005,.007];
 return ctx=>{
  const start=ctx.g.i.length,first=ctx.g.n;
  donor(ctx);
  sift(ctx,start,(p,c)=>alike(c.slice(0,3),[.72,.016,.020])&&c[3]!==kit.LIGHT[0]||p.every(([x,y,d])=>x<.23&&y>.40&&y<.54&&d>4.15)||p.every(([x,y,d])=>x>.775&&y>.895&&d>1.88&&d<2.02)
   // the slots in the wings and in the posts behind the doors, the dummy grilles of the bonnet
   ||p.every(([x,y,d])=>x>.7&&d>1.31&&d<1.66&&y>.53&&y<.67)||p.every(([x,y,d])=>d>2.87&&d<3.02&&y>.955&&y<1.095&&x>.4)&&alike(c.slice(0,3),deep)||p.every(([x,y,d])=>x>.12&&x<.385&&d>.60&&d<1.0&&y>.80));
  recoat(ctx,first,([x,y,d],c)=>d>1.35&&d<2.75&&y>.30&&y<.36&&alike(c,deep),kit.steel,kit.CHROME);
  axleEnds(ctx,kit,hoop);tidy(ctx,first);
 };
}
