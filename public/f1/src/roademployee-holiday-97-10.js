// Four employee castings between 1997 and 2010, redrawn from photographs of each in its blister on the garage's own bodies of the same castings,
// and the Ford panel truck of 1999. The bus and the milk van are those of roademployee-holiday-96-98.js.
import {pack as ford} from './road03b.js?v=2';
import {pack as rocket} from './road14e.js?v=2';
import {pack as dairyPack} from './road12t.js?v=2';
import {donorPack} from './road100-donor.js?v=3';
import {recoat,sift,tidy,alike} from './road100-fine.js?v=1';
import {bare,rims,glazed,several} from './roadhouse.js?v=2';
import {dairy} from './roadconv-h.js?v=2';
import {flipBus,busShape,tipUp,whiteTyres,vanShape,join} from './roademployee-holiday-96-98.js?v=3';
import {sedan40Body} from './roadconv-j.js?v=4';
import {parted} from './roadconv-aa.js?v=4';
import {pack as coupePack} from './road04d.js?v=3';
import {lin,STRIDE} from './mesh.js?v=5';import {K} from './car.js?v=7';
const R='employee-2000-00003',D='employee-2010-w1326',B='employee-2009-p9116',F='employee-1997-fat-fendered-40-white',T='employee-1999-00002';

// ---- 2009: the bus plated all over, white rubber on red plated wheels ----
const shine=lin('#c6c8c9');
const buses=donorPack([{pack:flipBus,car:'cvbus',shape:busShape([.395,.725]),cars:{[B]:{shape:{cap:shine,shelf:shine,trimming:['#7c1016','#2b2c30']},wheel:{...bare,tone:'#c3202f',front:{...bare,tone:'#c3202f'}},
 after:several(rims('street',{c:'#d21f30',cap:'#7e1019'}),whiteTyres,glazed('#a5141f',.86),
  // (the trumpet under the sill is red inside)
  (ctx,kit)=>{if(ctx.hi)ctx.twin(()=>ctx.g.lathe([.780,.184,ctx.dz(2.932)],[[.060,-.004],[.056,.008],[.0005,.010]],{axis:'z',segs:ctx.close?16:8,c:lin('#b01824'),m:kit.enamel}));})}}}]);

// ---- 2010: the milk van in red dye, white seats, broad white walls round the small bladed wheel ----
const van=dairy({glass:'#8f9a98',dark:false,shape:{...vanShape,trimming:['#dedbd3','#c9c6be',true]}});
const whiteWalls=(ctx,kit,{hoop})=>{const {G,spec,hi}=ctx;if(!hi)return;for(const k of [0,1]){const R=k?G.rR:G.rF,r=(k?spec.tyres.rimR:spec.tyres.rimF)*.0127;hoop(ctx,k,[[R-.036,.0040],[R-.039,.0080],[r+.010,.0085],[r+.006,.0040]],lin('#ebe8e0'),kit.seal);}};
const vans=donorPack([{pack:dairyPack,car:'milkvan',shape:van.shape,drop:van.drop,cars:{[D]:{wheel:{...bare},after:several(van.after,whiteWalls,rims('redline',{c:'#d8d6d0',cap:'#9b9c9c'}))}}}]);

// ---- 1997: the two-door sedan, as the casting is, not the coupe ----
// The plain wheel of those years: a flat plated disc with six round holes and the dark end of the axle.
const plainWheels=(ctx,kit,{turning})=>{
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{CHROME,enamel}=kit,c=lin('#d6d8da'),k=lin('#0c0d0f'),n=hero?48:close?28:hi?16:10;
 for(const w of [0,1]){const R=(w?spec.tyres.rimR:spec.tyres.rimF)*.0127,X=(w?G.trackR:G.trackF)/2+(w?G.wR:G.wF)/2,r=w?G.rR:G.rF,z=w?G.zr:G.zf,L=(o,p,m,q=c,s=n)=>g.lathe(o,p.map(([a,b])=>[a*R,b]),{segs:s,c:q,m});
  ctx.twin(()=>{let v,e;turning(ctx,w,1,()=>{
   L([X,r,z],[[1.02,.002],[1,.0085],[.95,.0090],[.91,.003],[.88,-.006],[.84,-.008],[.34,-.008],[.30,-.003],[.24,-.002]],CHROME);L([X,r,z],[[.24,-.002],[.21,.004],[.0005,.005]],enamel,k,hero?20:10);v=g.n;
   if(hi)for(let j=0;j<6;j++){const a=(j+.3)*Math.PI/3,o=[X,r+.60*R*Math.cos(a),z+.60*R*Math.sin(a)];L(o,[[.150,-.0075],[.0005,-.0070]],enamel,k,hero?16:close?10:6);}e=g.n;
  });for(let i=v;i<e;i++)g.v[i*STRIDE+16]+=.1;});}}; // (the holes give way to the blur of a turning wheel)
// What the casting has not: treads on the running boards, tail pipes.
const plainBoards=(ctx,kit)=>{recoat(ctx,0,([x,y,d],c,m)=>x>.60&&y<.42&&d>1.05&&d<2.75&&c[0]<.12&&!alike(m,kit.CHROME),ctx.paint,ctx.PAINT);sift(ctx,0,p=>p.every(([x,y,d])=>y<.34&&x>.20&&x<.62&&d>3.95));};
// The casting stands an eighth taller over its wheels than the garage's sedan; its seams are shallow.
const TALL=1.13,taller=ctx=>{const v=ctx.g.v;for(let o=0;o<v.length;o+=STRIDE){if(v[o+16]>=1&&v[o+16]<2.9||v[o+1]<=.25)continue;v[o+1]=.25+(v[o+1]-.25)*TALL;const y=v[o+4]/TALL,l=Math.hypot(v[o+3],y,v[o+5])||1;v[o+3]/=l;v[o+4]=y/l;v[o+5]/=l;if(v[o+16]>=2.9)v[o+14]=.25+(v[o+14]-.25)*TALL;}};
const faint=(ctx,kit)=>recoat(ctx,0,(p,c)=>alike(c,kit.tint(ctx.paint,.13)),ctx.paint.map(q=>q*.40),kit.seal);
// Nothing opens on this casting: the lid of the garage's coupe is part of the body here.
const shutFast=({g})=>{for(let o=0;o<g.v.length;o+=STRIDE)if(g.v[o+16]>=7)for(let j=13;j<17;j++)g.v[o+j]=0;};
const sedans=donorPack([{pack:coupePack,car:'coupe40',cars:{[F]:{shape:{trimming:['#a51d2b','#7d1620',true]},wheel:{...bare,tone:'#cfd1d2'},
 after:several(sedan40Body,shutFast,plainBoards,faint,taller,plainWheels,glazed('#8e0f1c',.86))}}}]);

// ---- 2000: the streamlined tanker, green above its belt and silver below, dished wheels without a white wall ----
const BELT=.94,redTail=(ctx,kit)=>recoat(ctx,0,([x,y,d],c,m)=>m[0]===ctx.PAINT[0]&&d>6.28&&d<7.2&&alike(c,kit.tint(ctx.paint,BELT)),lin('#cf2a33'),ctx.PAINT); // (where neither flank nor roof takes the artwork)
const tanker=donorPack([{pack:rocket,car:'rocketoil',cars:{[R]:{open:true,shape:{cabin:{glassTint:'#3a3a22'}},after:several(redTail,parted({belt:'#c7c9c8',hull:'#c7c9c8',wing:'#c7c9c8'}),glazed('#6d6a2c',.60))}}}]);
// (the ends of the axles in the wheels are for the studio alone: on the road this body has no triangles to spare)
const oil={...tanker,features:kit=>{const draw=tanker.features(kit)[R];return {[R]:ctx=>{draw(ctx);if(!ctx.hero){sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.30,.30,.31])&&p.every(([x,y])=>x>.5&&y<.9));tidy(ctx,0);}}};}};

// ---- 1999: the panel truck of 1956 (as redrawn before) ----
const copper=lin('#bc8e42'),mag={count:5,width:.033,twist:0,lip:.025,dish:.028,hub:true,polished:true,bright:false,taper:[1.12,.92,.95,1.2],cap:'#d2ae58',tone:'#c99d38'};
const truck={shapes:{[T]:{...ford.shapes.panel56,cabin:{...ford.shapes.panel56.cabin,glassTint:'#d9ae43'},trimming:['#bd923f','#b48b39',true]}},wheels:{[T]:{...ford.wheels.panel56,...mag,front:mag,holes:undefined}},
 features:kit=>({[T]:ctx=>{ford.features(kit).panel56(ctx);gilded(ctx);}}),openers:(kit,api)=>({[T]:(ctx,parts)=>truckOpen(ctx,parts,kit,api)})};
function gilded(ctx){
 const {g,G,hero}=ctx,redline=[[.72,.016,.020],[.74,.016,.020],[.65,.030,.030]];
 // (the donor's ring on the tyres goes, its glass turns yellow, its bright parts and seats gold)
 {const kept=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const o=j*STRIDE;return g.v[o+16]>.5&&g.v[o+16]<2.1&&redline.some(c=>c.every((p,m)=>Math.abs(p-g.v[o+6+m])<1e-6));}))continue;kept.push(...q);}g.i=kept;}
 const yellow=lin('#dbc64e');
 for(let i=0;i<g.v.length;i+=STRIDE){const v=g.v,kind=v[i+9],d=v[i+2]-G.z0,y=v[i+1],x=Math.abs(v[i]);if(v[i+16]!==0)continue;
  if(kind===K.GLASS){for(let j=0;j<3;j++)v[i+6+j]=yellow[j];v[i+11]=.87;}
  if((kind===K.METAL&&y<.62)||(kind===K.COLOR&&d>1.55&&d<2.57&&x<.56&&y>.55&&y<1.6&&v[i+12]<.9)){for(let j=0;j<3;j++)v[i+6+j]=copper[j];v[i+9]=K.METAL;v[i+10]=.28;v[i+11]=.80;v[i+12]=.30;}
 }
 // (no words on the plate)
 if(hero){const far=ctx.stern(0,.56,.018)[2]-G.z0-.006;g.i=g.i.reduce((out,_,i,a)=>{if(i%3)return out;const q=a.slice(i,i+3);if(!q.every(j=>{const o=j*STRIDE;return g.v[o+16]===0&&g.v[o+2]-G.z0>far&&Math.abs(g.v[o])<.153&&g.v[o+1]>.512&&g.v[o+1]<.61;}))out.push(...q);return out;},[]);}
}
function truckOpen(ctx,parts,kit,api){
 const {g,paint,PAINT,bonnet}=ctx,{box,rod}=api.tools(ctx),{C,CHROME,METAL,pair,tint}=kit,black=lin('#222324'),iron=lin('#555758'),hinge=[7,0,.36,.12];
 // Original 1999 F-100 panel truck has a complete forward-tipping
 // nose/front fenders. Wheels and the chromed V8 remain on fixed chassis.
 api.carve(ctx,[{pick:(p,t)=>(t<parts.cabin||t>=parts.features)&&p[2]<1.46,cut:[[0,0,1,1.39],[0,-1,0,-.36]],hinge,back:(r,t)=>t<parts.cabin?[.014,tint(paint,.62),PAINT]:null}],kit);
 box(0,.30,.77,.68,.09,.99,black,C(.55));box(0,.55,.98,.37,.36,.63,iron,C(.55));
 pair(g,()=>{box(.24,.69,.98,.24,.14,.59,copper,METAL);for(let j=0;j<4;j++)rod([[.25,.64,.75+j*.15],[.40,.48,.76+j*.15],[.42,.35,.81+j*.15]],.024,copper,CHROME,8);});
 const d=.99,y=bonnet(d,0)[1];box(0,y-.06,d,.28,.21,.38,iron,METAL);box(0,y+.025,d,.29,.09,.40,copper,CHROME);box(0,y+.128,d,.34,.124,.34,copper,CHROME);
 for(let j=0;j<7;j++){rod([[-.14+j*.28/6,y+.075,d-.173],[-.14+j*.28/6,y+.180,d-.173]],.009,black,C(.45),8);rod([[-.15+j*.05,y+.193,d-.14],[-.15+j*.05,y+.193,d+.14]],.010,black,C(.4),9);}
}
const all=join(buses,vans,sedans,oil,truck);
export const pack={...all,openers:(kit,api)=>({...all.openers(kit,api),[B]:tipUp(kit,api)})};
