// The original US 1971 Olds 442 6467, yellow Spectraflame (no owner-applied
// sticker sheet on this photographed physical example). The later RLC
// retool was based on this same basic 1970 442 silhouette, but the actual
// 1971 toy has bare zinc face/taillights, black raised wing, cap redlines,
// white molded cabin and unpainted one-piece engine, no modern mirrors.
import{donorPack}from'./road100-donor.js?v=2';
import{donor as old,features11}from'./road11.js?v=6';
import{any,mirrors,pipes,post,tinted,glazed}from'./roadhouse.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const key='vintage-6467-us-yellow',dark=lin('#24211d'),zinc=lin('#c6c8bc'),white=lin('#eee7d8');
const src={...old,features:kit=>features11({...kit,LIGHT:kit.METAL,LENS:kit.METAL})};
const wheel={count:5,width:.038,lip:.025,twist:0,dish:.026,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],tone:'#c6c8bf',cap:'#d8d9d0'};
export const pack=donorPack([{pack:src,car:'olds442',cars:{[key]:{
 shape:{plain:true,columns:14,rake:0,arches:[[.407,.010,0,1],[.435,.012,0,1]],trimming:['#eee7d8','#d8d3c2',true],cabin:{pillarless:true,glassTint:'#bacac3'}},
 wheel,drop:any(mirrors(1.78,2.02),pipes(4.4),tinted([.98,.36,.02],[.74,.030,.022]),post(3.00,3.08)),
 after:(ctx,kit,tools,first)=>{
  const{g,G,S,hero,hi,close,bonnet,dz}=ctx,{C,METAL,grid,range,enamel}=kit,{rod,box}=clubTools(kit).shop(ctx),plastic=C(.45,.025,.18);
  // The original rear raised black plastic wing has separate short stanchions.
  for(const s of[-1,1]){rod([[s*.53,.935,4.69],[s*.55,1.04,4.72],[s*.55,1.14,4.72]],.047,dark,plastic,hero?14:hi?10:6);box(s*.55,1.136,4.72,.13,.075,.18,dark,plastic);}
  const top=(d,x)=>1.17+.014*Math.cos(Math.PI*x/.65)-.018*(d-4.66);
  grid(g,range(hero?22:hi?12:3,u=>{const x=(2*u-1)*.65;return range(hero?8:hi?4:2,v=>{const d=4.60+.23*v;return [x,top(d,x)+.023*Math.sin(Math.PI*v),dz(d)];});}),dark,plastic);
  grid(g,range(hero?18:hi?10:2,u=>{const x=(2*u-1)*.65;return[[x,top(4.60,x)-.025,dz(4.60)],[x,top(4.60,x),dz(4.60)]];}),dark,plastic,true);
  grid(g,range(hero?18:hi?10:2,u=>{const x=(2*u-1)*.65;return[[x,top(4.83,x),dz(4.83)],[x,top(4.83,x)-.023,dz(4.83)]];}),dark,plastic,true);
  // Original capped redlines at every LOD, including track far.
  if(!hi)for(let k=0;k<2;k++){const R=k?G.rR:G.rF;tools.hoop({...ctx,hi:true},k,[[R-.017,.003],[R-.034,.003]],[.72,.016,.020],enamel,10);}
  // Bare zinc lamp inserts are not modern illuminated lenses.
  for(let k=first*STRIDE;k<g.v.length;k+=STRIDE)if(g.v[k+9]===K.METAL&&g.v[k+2]-G.z0<.22&&g.v[k+1]>.52&&g.v[k+1]<.75){for(let j=0;j<3;j++)g.v[k+6+j]=zinc[j];}
  glazed('#b9c9c4',.90)(ctx,kit);
 },
 open:true,
 bay:(ctx,kit)=>{const {g,G}=ctx;for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0,y=g.v[k+1],x=Math.abs(g.v[k]);if(g.v[k+16]===0&&d>.25&&d<1.55&&y>.43&&x<.56&&(g.v[k+9]===K.METAL||g.v[k+9]===K.COLOR&&g.v[k+12]<.9&&g.v[k+6]+g.v[k+7]+g.v[k+8]>.08)){for(let j=0;j<3;j++)g.v[k+6+j]=zinc[j];for(let j=0;j<4;j++)g.v[k+9+j]=kit.METAL[j];}}}
}}}]);
