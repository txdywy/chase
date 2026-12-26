// A car drawn elsewhere, set higher or lower over its wheels, or made longer between them: its shape, its details and its opening parts are
// all written in distances from the ground and from the nose, so the drawing is run in its own measures and carried to the new place.
import {STRIDE} from './mesh.js?v=5';

const FROMSIDE=['side','pane'],FROMEND=['front','rear','prow','stern'],BYROW=['bonnet','rail'];
// The tools of ctx as seen by a drawing whose heights are `up` lower and whose distances run on by to(d).
// blob and line tell the skins of the car apart, so they are handed the real ones, and what they lay is brought back to the drawing's measures.
function view(ctx,{up=0,to=d=>d,G}){
 const at=Object.create(ctx),low=p=>[p[0],p[1]-up,...p.slice(2)],real=new Map(),own={G:{...ctx.G,...G},dz:d=>ctx.dz(to(d))};
 for(const n of FROMSIDE)if(ctx[n])own[n]=(d,y,l)=>low(ctx[n](to(d),y+up,l));
 for(const n of FROMEND)if(ctx[n]){own[n]=(x,y,l)=>low(ctx[n](x,y+up,l));Object.assign(own[n],ctx[n]);}
 for(const n of BYROW)if(ctx[n])own[n]=(d,...r)=>low(ctx[n](to(d),...r));
 if(ctx.screen)own.screen=(...r)=>low(ctx.screen(...r));
 if(ctx.B)own.B=d=>{const b=ctx.B(to(d));return {...b,yc:b.yc-up,yh:b.yh-up};};
 for(const n of FROMSIDE)real.set(own[n],[ctx[n],([d,...r])=>[to(d),...r.map(y=>y+up)]]);
 for(const n of FROMEND)real.set(own[n],[ctx[n],([x,...r])=>[x,...r.map(y=>y+up)]]);
 real.set(own.bonnet,[ctx.bonnet,([d,...r])=>[to(d),...r]]);
 for(const n of ['blob','line'])own[n]=(f,pts,...r)=>{const q=real.get(f);if(!q)return ctx[n](f,pts,...r);const s=ctx.g.n,o=ctx[n](q[0],pts.map(q[1]),...r);lift(ctx.g,s,-up);return o;};
 return Object.assign(at,own);
}
// Every vertex from number s on, and the hinge it turns about, `up` higher.
function lift(g,s,up){if(up)for(let k=s*STRIDE;k<g.v.length;k+=STRIDE){g.v[k+1]+=up;if(g.v[k+16])g.v[k+14]+=up;}}

const up1=(rows,h)=>rows?.map(([a,y,...r])=>[a,y&&y+h,...r]),up0=(rows,h)=>rows?.map(([y,...r])=>[y+h,...r]);
// pack with its car `car` h higher (or lower) over its wheels. The height in the car's own data has to follow.
export function raised(pack,car,h){
 const S=pack.shapes[car],c=S.cabin,axles=q=>q?.axles?{...q,top:q.top-h,axles:q.axles.map(([d,r])=>[d,r-h])}:q,G=ctx=>({rF:ctx.G.rF-h,rR:ctx.G.rR-h,H:ctx.G.H-h});
 const shape={...S,sill:S.sill+h,body:S.body.map(([d,a,b,...r])=>[d,a+h,b+h,...r]),nose:up0(S.nose,h),tail:up0(S.tail,h),roof:up1(S.roof,h),
  ...(S.bonnet?{bonnet:(d,x,q)=>S.bonnet(d,x,{...q,yc:q.yc-h,yh:q.yh-h})+h}:{}),...(S.sideWidth?{sideWidth:(d,y,q)=>S.sideWidth(d,y-h,axles(q))}:{}),
  ...(S.hem?{hem:(d,open,...r)=>S.hem(d,open-h,...r)+h}:{}),...(S.floor?{floor:d=>S.floor(d)+h}:{}),...(S.lid?.open?{lid:{...S.lid,open:S.lid.open+h}}:{}),
  cabin:{...c,...(c.heel?{heel:c.heel+h}:{}),...(c.frit?{frit:c.frit+h}:{})}};
 return {shapes:{[car]:shape},wheels:pack.wheels,
  features:kit=>{const run=pack.features(kit)[car];return {[car]:ctx=>{const s=ctx.g.n,at=view(ctx,{up:h,G:G(ctx)});run(at);lift(ctx.g,s,h);if(at.frame!==ctx.frame)ctx.frame=at.frame;}};},
  openers:pack.openers&&((kit,api)=>{const run=pack.openers(kit,api)[car];return run?{[car]:(ctx,parts)=>{const at=view(ctx,{up:h,G:G(ctx)});lift(ctx.g,0,-h);run(at,parts);lift(ctx.g,0,h);}}:{};})};
}
// The details of a car, run on a body that has grown by `more` between its wheels; to: where each distance has gone.
export const stretched=(run,more,to)=>ctx=>run(view(ctx,{to,G:{WB:ctx.G.WB-more}}));
