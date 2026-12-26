// The Lamborghini of the 100% castings: the hand-drawn body of the 1971 car (road25g.js) in the trim of this older
// tool, which has a black sill and grille panel, one red lamp a side, plated wheels, and only its tail to open.
// From photographs of the 19901 and 54554 castings (both sides, rear, opened tail). No scans or third-party meshes.
import {SHAPES25G,WHEELS25G,features25g,openers25g} from './road25g.js?v=1';
import {parts26} from './road26f.js?v=3';
import {alike,axleEnds,recoat,sift,tidy} from './road100-fine.js?v=1';

export const miuraShape={...SHAPES25G.miura,trimming:['#1b1c20','#1b1c20']};
export const miuraWheel={...WHEELS25G.miura,count:10,holes:[.112,.0165,1.5],twist:0,tone:'#dcdddb',cap:'#e4e4e2',bright:true,polished:true};

export function miuraFeature(kit){
 const {C,LIGHT,tint}=kit,base=features25g(kit).miura,{hoop}=parts26(kit),satin=C(.42,.1,.35),gloss=C(.16,.05,.89),ink=[.010,.011,.013],ruby=[.34,.012,.022];
 return ctx=>{
  const {g,hi,far,paint,PAINT,rear,twin,blob,line}=ctx;
  // (what the tail carries away with it is laid down before the marker that the donor sets)
  twin(()=>{
   blob(rear,[[.360,.514,.616],[.520,.510,.618],[.690,.520,.610]],ruby,LIGHT,.017,{n:hi?14:7,across:3,r0:.022,r1:.030,rim:[.010,ink,gloss,.014]});
   if(hi)for(const x of [.470,.585])line(rear,[[x,.530],[x,.598]],.0030,[.12,.006,.010],LIGHT,.019);
  });
  if(!far)blob(rear,[[-.125,.476,.556],[0,.474,.560],[.125,.476,.556]],paint,PAINT,.026,{n:hi?12:6,across:3,r0:.014,r1:.014,rim:[.010,tint(paint,.45),PAINT,.002]});
  axleEnds(ctx,kit,hoop);
  const own=g.i.length,mine=g.n;
  base(ctx);
  const tail=g.i.splice(ctx.frame);
  // Left out: the lamps let into the flanks, the three-part lamps, the slats behind the side glass.
  sift(ctx,own,(p,c)=>p.every(([x,y,d])=>x>.58&&d>.262&&d<.42&&y>.305&&y<.390)||p.every(([x,y,d])=>x>.58&&d>3.97&&d<4.13&&y>.44&&y<.54)
   ||p.every(([x,y,d])=>x>.33&&x<.70&&d>4.22&&y>.50&&y<.625)||p.every(([x,y,d])=>x>.38&&x<.62&&d>4.2&&y>.41&&y<.468)||p.every(([x,y,d])=>x>.45&&d>2.50&&d<2.84&&y>.728&&y<1.02)&&alike(c.slice(0,3),paint));
  ctx.frame=g.i.length;
  for(const k of tail)g.i.push(k);
  // Also left out: the number plate and the pipes.
  sift(ctx,ctx.frame,p=>p.every(([x,y,d])=>x<.17&&d>4.25&&y>.36&&y<.47)||p.every(([x,y,d])=>x>.3&&x<.45&&d>3.9&&y<.31&&y>.2));
  // The silver sill, the honeycomb and the frame of the screen are black on this casting.
  recoat(ctx,mine,([x,y,d])=>y<.225&&d>1.35&&d<3.02&&x>.5,ink,satin);
  recoat(ctx,mine,([x,y,d],c)=>d>1.40&&d<2.35&&y>.72&&alike(c,[.62,.63,.65]),ink,satin);
  tidy(ctx,mine);
 };
}

// One clamshell: the donor's tail and twelve cylinders, without its opening nose and what lies under that.
export function miuraOpener(kit,api){
 const front=h=>h?.[0]===10,open=openers25g(kit,{...api,
  carve:(ctx,list,k)=>api.carve(ctx,list.filter(e=>!front(e.hinge)).map(e=>e.hinge?e:{...e,pick:(p,t)=>p[2]>2.4&&e.pick(p,t)}),k),
  moving:(ctx,hinge,draw)=>{if(!front(hinge))api.moving(ctx,hinge,draw);}}).miura;
 return (ctx,parts)=>{
  const {g,G}=ctx,own=g.n;
  open(ctx,parts);
  // (what the donor stows under its nose has no lid here: everything new ahead of the seats goes)
  const spare=k=>k>=own&&g.v[k*17+16]===0&&g.v[k*17+2]-G.z0<1.66;
  // (and so do the slivers of floor that the cut leaves hanging on the tail)
  const sliver=k=>g.v[k*17+16]===7.5&&g.v[k*17+6]<.01&&g.v[k*17+1]<.2175&&g.v[k*17+2]-G.z0<2.945;
  g.i=g.i.filter((_,j,all)=>{const t=j-j%3;return ![spare,sliver].some(f=>f(all[t])&&f(all[t+1])&&f(all[t+2]));});
 };
}
