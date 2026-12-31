// 1970 original physical releases, distinct from later RLC / convention castings.
// Classic Nomad: body-colour ribbed roof, open sunroof, molded hood scoops,
// original rear-hinged bonnet, white cabin, unequal original cap/redline wheels.
// Sand Crab: US red, black cabin and clear visor, fixed original rear deck.
// The Demon: HK green, black chopped roof, blue glass, bare cast V8,
// no modern collector graphics or whole-body opening.
import {trifive,bar55} from './roadrlc-tri.js?v=5';
import {pack as crab} from './road08k.js?v=3';
import {pack as demon} from './road06f.js?v=2';
import {parts26} from './road26f.js?v=3';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {mix,smooth,bump} from './road100-trim.js?v=1';
const N='vintage-6404-us-purple',S='vintage-6403-us-red',D='vintage-6401-hk-green';
const red=[.72,.016,.020],cast=lin('#c7c8c5'),white=lin('#f0eedb'),black=lin('#242625'),blue=lin('#4387a9'),roof=lin('#191b1b');
const wheel={count:5,width:.038,lip:.025,twist:0,caliper:'#282b2c',dish:.018,polished:true,hub:true,taper:[.78,.92,1.23,1.60],cap:'#c9cccd',tone:'#d3d4d4'};
const same=(v,i,c)=>c.every((n,j)=>Math.abs(n-v[i+6+j])<1e-5);
const col=(v,i,c,mat)=>{for(let j=0;j<3;j++)v[i+6+j]=c[j];if(mat)for(let j=0;j<4;j++)v[i+9+j]=mat[j];};
const filter=(g,test)=>{const keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(!q.every(j=>test(g.v,j*STRIDE)))keep.push(...q);}g.i=keep;};
const ring=(ctx,kit)=>{const{hoop}=parts26(kit);const detail=ctx.hi?ctx:{...ctx,hi:true};for(let k=0;k<2;k++){const R=k?ctx.G.rR:ctx.G.rF,profile=ctx.hi?[[R-.026,.001],[R-.028,.004],[R-.043,.004],[R-.045,.001]]:[[R-.028,.003],[R-.043,.003]];hoop(detail,k,profile,red,kit.enamel,ctx.hi?undefined:10);}};
const nomad=trifive(N,{year:55,estate:true,front:.80,length:4.96,r:[.347,.401],up:.014,trim:(t,kit)=>bar55(t,{...kit,silver:[t.paint,t.PAINT]}),wheel,trimming:['#f0eedb','#dddac7'],hole:[.105,.335,.56],after:t=>{
 const {g,bonnet,range,twin,grid,paint,PAINT,pick,hero,hi}=t;
 // These twin raised tapered ridges are molded into the original hinged bonnet.
 // The surface is closed right down to the bonnet, not floating cosmetic scoops.
 twin(()=>grid(g,range(pick(24,17,9,5),a=>{const d=mix(.42,1.33,a),w=.105*bump(a-.48,.36)+.027;
  return range(pick(13,9,6,4),u=>{const q=2*u-1,x=.355+w*q,l=.052*Math.sin(Math.PI*a)**.65*Math.max(0,1-q*q)**1.8;return bonnet(d,x,l+.002);});}),paint,PAINT,true));
}});
// Original cast bright work and blacked-out recessed grille; no modern
// external mirrors. Preserve closed/open body identity and all donor meshes.
function nomadFinish(ctx,kit){
 const {g,G,paint,PAINT}=ctx,v=g.v,mat=kit.C(.51,.02,.17);
 for(let i=0;i<v.length;i+=STRIDE){const [x,y,z]=v.slice(i,i+3),d=z-G.z0;
  if(v[i+9]===K.GLASS&&v[i+16]===0){col(v,i,lin('#bfc6bf'));v[i+11]=.95;}
  if(v[i+16]===0&&d<.10&&Math.abs(x)<.56&&y>.56&&y<.77&&v[i+9]!==K.LIGHT&&v[i+9]!==K.GLASS)col(v,i,black,mat);
  if(v[i+16]===0&&d<.22&&y>.55&&y<.75&&same(v,i,[.98,.36,.02]))col(v,i,cast,kit.C(.28,.66,.22));
 }
 // The original toy body does not carry the separate modern side mirrors.
 filter(g,(v,i)=>{const d=v[i+2]-G.z0;return v[i+16]===0&&Math.abs(v[i])>.82&&d>1.73&&d<1.96&&v[i+1]>1.008&&v[i+9]===K.METAL;});
 ring(ctx,kit);
}
const cShape={...crab.shapes.sandcrab,trimming:['#242625','#252728',true]},dShape={...demon.shapes.imp70,trimming:['#f0eedb','#dddac7',true]};
function sandFinish(ctx,kit){
 const {g,G,paint,PAINT}=ctx,v=g.v;
 for(let i=0;i<v.length;i+=STRIDE){const [x,y,z]=v.slice(i,i+3),d=z-G.z0;
  if(v[i+16]===0&&d>.99&&d<2.45&&y>.25&&y<1.10&&(same(v,i,[.70,.62,.52])||same(v,i,[.46,.40,.33])))col(v,i,black,kit.C(.58,.03,.16));
  // In the original mould the underside struts are bright unpainted diecast.
  if(v[i+16]===0&&y<.70&&same(v,i,[.70,.40,.03]))col(v,i,cast,kit.C(.32,.65,.30));
  if(v[i+9]===K.GLASS){col(v,i,lin('#aebbbd'));v[i+11]=.95;}
 }
}
function demonFinish(ctx,kit){
 const {g,G,paint,PAINT}=ctx,v=g.v,mat=kit.C(.70,.02,.10),metal=kit.C(.32,.62,.28);
 for(let i=0;i<v.length;i+=STRIDE){const [x,y,z]=v.slice(i,i+3),d=z-G.z0;
  if(v[i+16]===0&&d>1.55&&d<3.88&&y>.35&&y<1.24&&(same(v,i,[.42,.018,.020])||same(v,i,[.20,.010,.012])))col(v,i,white,kit.C(.55,.03,.17));
  if(v[i+9]===K.GLASS){col(v,i,blue);v[i+11]=.95;}
  if(v[i+16]===0&&d>1.90&&d<3.96&&y>1.222&&same(v,i,paint))col(v,i,roof,mat);
  if(v[i+16]===0&&d>4.00&&Math.abs(x)>.4&&y>.610&&y<.8&&same(v,i,[.62,.014,.012]))col(v,i,paint,PAINT);
 }
 // Remove the later convention's added display plate, keep the casting bumper.
 filter(g,(v,i)=>v[i+16]===0&&v[i+2]-G.z0>4.204&&Math.abs(v[i])<.126&&v[i+1]>.403&&v[i+1]<.49);
}
export const pack={
 shapes:{...nomad.shapes,[S]:cShape,[D]:dShape},wheels:{...nomad.wheels,[S]:{...wheel,dish:.018},[D]:{...wheel,dish:.028}},
 features:kit=>({[N]:ctx=>{nomad.features(kit)[N](ctx);nomadFinish(ctx,kit);},[S]:ctx=>{crab.features(kit).sandcrab(ctx);sandFinish(ctx,kit);if(!ctx.hi)ring(ctx,kit);},[D]:ctx=>{demon.features(kit).imp70(ctx);demonFinish(ctx,kit);if(!ctx.hi)ring(ctx,kit);}}),
 openers:(kit,api)=>({[N]:(ctx,parts)=>{const{g,G}=ctx,start=g.n;nomad.openers(kit,api)[N](ctx,parts);
  // The original mechanism reveals the one unpainted cast motor, not a
  // coloured contemporary engine. The bay and its fixed motor stay down.
  for(let i=start*STRIDE;i<g.v.length;i+=STRIDE)if(g.v[i+16]===0&&g.v[i+2]-G.z0<1.52&&g.v[i+1]>.35)col(g.v,i,cast,[K.METAL,.34,.62,.30]);}})};
