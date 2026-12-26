// The E-Type of the 100% castings: the hand-drawn body of the 1964 coupe (road25b.js) in the trim of this older tool:
// white lamp covers, one amber lamp a side under them, red lamps in the tail, broad plated window frames, no mirrors.
// From photographs of the 22320 and 56578 castings (three-quarter view, both sides, opened front). No scans or third-party meshes.
import {SHAPES25B,WHEELS25B,features25b,openers25b} from './road25b.js?v=1';
import {alike,recoat,sift,tidy} from './road100-fine.js?v=1';
const base=SHAPES25B.etype;

export const etypeShape=trim=>({...base,rhd:false,trimming:[trim,trim,true],cabin:{...base.cabin,trim:.024}});
export const etypeWheel={...WHEELS25B.etype,width:.0052,lip:.022,tone:'#dcdddb',cap:'#e4e4e2',bright:true};

export function etypeFeature(kit){
 const {C,LIGHT,LENS}=kit,donor=features25b(kit).etype,ruby=[.55,.020,.018];
 return ctx=>{
  const {g,bonnet}=ctx,start=g.i.length,first=g.n;
  donor(ctx);
  // Left out: the number plate, the mirrors on the wings.
  sift(ctx,start,p=>p.every(([x,y,d])=>x<.23&&d>4.25&&y>.50&&y<.625)||p.every(([x,y,d])=>x>.47&&x<.73&&d>1.02&&d<1.19&&y>bonnet(d,x)[1]-.012));
  recoat(ctx,first,([x,y,d],c)=>d<.45&&y>.545&&alike(c,[.30,.31,.33]),[.74,.75,.77],LENS);
  recoat(ctx,first,([x,y,d],c,m)=>d<.40&&x>.50&&y>.485&&y<.545&&m[0]===LENS[0],[.95,.34,.02],LENS);
  recoat(ctx,first,([x,y,d],c)=>d>3.9&&alike(c,[.78,.17,.02]),ruby,LIGHT);
  tidy(ctx,first);
 };
}
export const etypeOpener=(kit,api)=>openers25b(kit,api).etype;
