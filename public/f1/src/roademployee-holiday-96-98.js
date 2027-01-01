// Two employee castings of the nineties: the white Drag Bus of 1996 and the green Dairy Delivery of 1998, redrawn from photographs of both in
// their blisters on the garage's own bodies of the same castings. What the later employee cars of the same two castings share with them is here too.
import {pack as busPack} from './roadconv-bus.js?v=3';
import {pack as dairyPack} from './road12t.js?v=2';
import {donorPack} from './road100-donor.js?v=3';
import {bare,rims,glazed,several} from './roadhouse.js?v=2';
import {dairy} from './roadconv-h.js?v=2';
import {STRIDE,lin} from './mesh.js?v=5';
const mix=(a,b,t)=>a+(b-a)*t;

// ---- the flip-top bus ----
const AX=[.730,3.390];
// The employee buses stand almost level, with a taller opening over the front wheel than over the hind one.
const ARCH=[[.365,.700],[.560,.540]],FOOT=d=>d<.42?mix(.345,.300,d/.42):d>3.93?mix(.300,.345,(d-3.93)/.15):d>1.10&&d<2.83?.205:.300;
const hem=arch=>d=>{const foot=FOOT(d);let y=foot;AX.forEach((a,k)=>{const [w,top]=arch[k],u=Math.abs(d-a)/w;if(u<1)y=Math.max(y,foot+(top-foot)*(1-u**7)**(1/3.2));});return y;};
export const busShape=(front=ARCH[0])=>({rake:-.026,hem:hem([front,ARCH[1]]),arches:[[front[0],-.01,0,1],[ARCH[1][0],-.33,0,1]],fan:24,columns:12,fence:3.20,vents:[.700,1.060,8,3.560,3.900]});
// (the ranges of the shell are told to the opener below; the studio's own mesh alone is cut)
export const flipBus={...busPack,features:kit=>{const draw=busPack.features(kit).cvbus;return {cvbus:ctx=>{ctx.employeeBusOpening=ctx.hero;draw(ctx);if(ctx.employeeBusRanges)ctx.tail=ctx.employeeBusRanges;}};}};
// The whole shell tips forward off its chassis about a pin under the nose; the frame, the seats, the engine with its blower and the wheels stay.
export const tipUp=(kit,api)=>(ctx,parts)=>{
 const {g,G}=ctx,{carve,tools,lacquer}=api,{box,rod,pipe}=tools(ctx),{C,CHROME,METAL,pair,tint,steel}=kit,hinge=[7,0,.40,.02],ax=AX[1],black=lin('#1d1d20'),iron=lin('#8d9194'),m=C(.38,.05,.31),end=G.L;
 const helm=[0,0,0];let turns=0;for(let o=0;o<g.v.length;o+=STRIDE)if(g.v[o+16]>2.9&&g.v[o+16]<3.1){turns++;for(let j=0;j<3;j++)helm[j]+=g.v[o+j];}helm.forEach((q,j)=>helm[j]=q/turns); // (the steering wheel stays too, on a column of its own)
 const [from,sides,posts,cap]=ctx.tail,I=g.i.slice(),V=g.v;
 const under=(t,y)=>[0,1,2].every(k=>{const o=I[t+k]*STRIDE;return V[o+4]<-.72&&Math.abs(V[o])<.80;})&&y<.60; // (the closed floor of the garage's body, and what lines its wheel wells)
 carve(ctx,[
  {pick:([,y],t)=>t<parts.cabin&&under(t,y)},
  {pick:(c,t)=>t<parts.cabin,hinge,back:r=>lacquer(r)?[.012,tint(ctx.paint,.55),C(.55)]:null},
  {pick:([x,y,d],t)=>t<parts.interior||t<from&&y>.72&&d<.95,hinge}, // (the glass, and the dash that hangs under it)
  {pick:([x,y,d],t,kind)=>t>=from&&t<posts&&!(kind===CHROME[0]&&y<.30&&Math.abs(x)<.84&&d>1.6&&d<3)&&!(kind===METAL[0]&&y<.345&&d>3.7)||t>=cap&&!(y<.28&&d>2.9&&d<2.96),hinge},
 ],kit);
 pair(g,()=>{
  rod([[.34,.25,.30],[.34,.25,2.45],[.37,.36,ax-.20],[.37,.36,end-.20]],.036,iron,METAL,10);
  rod([[.56,G.rF,AX[0]],[.32,.28,1.10]],.028,black,m,8);rod([[.53,G.rR,ax],[.34,.32,ax-.50]],.032,black,m,8);
  for(let j=0;j<2;j++)pipe([[.26,.72,2.74+j*.28],[.46,.69,2.80+j*.28],[.44,.52,3.06+j*.19],[.27,.50,end-.30]],.036,steel,CHROME,10);
  box(.25,.66,3.02,.26,.20,.58,iron,METAL);for(let j=0;j<7;j++)box(.385,.66,2.79+j*.077,.02,.20,.026,iron,METAL);
  rod([[.40,.30,.24],[.40,.62,.30],[.30,.74,.34]],.020,iron,METAL,8);
 });
 rod([[helm[0],.30,helm[2]-G.z0-.34],[helm[0],helm[1]-.02,helm[2]-G.z0-.02]],.020,black,m,10);rod([[helm[0],.30,helm[2]-G.z0-.34],[.34,.26,helm[2]-G.z0-.34]],.020,black,m,8);
 rod([[-.40,.40,.10],[.40,.40,.10]],.026,steel,CHROME,10); // the pin
 box(0,.52,3.02,.44,.28,.66,iron,METAL);box(0,.86,3.02,.34,.20,.50,steel,CHROME);for(let j=0;j<7;j++)box(0,.97,2.82+j*.067,.30,.022,.020,steel,CHROME);box(0,1.03,3.02,.24,.10,.26,steel,CHROME);
 rod([[-.50,.30,1.95],[-.52,1.14,1.90],[-.44,1.24,1.88],[.44,1.24,1.88],[.52,1.14,1.90],[.50,.30,1.95]],.022,steel,CHROME,10);
};
// A deep black dish with ten bright studs round it inside a polished lip: the hind wheel of 1996.
const studded=(ctx,kit,{turning})=>{
 if(ctx.far)return;const {g,G,spec,hero,close,hi}=ctx,{CHROME,METAL,enamel}=kit,R=spec.tyres.rimR*.0127,O=[G.trackR/2+G.wR/2,G.rR,G.zr],c=lin('#dfe2e6'),k=lin('#17181b'),n=hero?48:close?28:hi?16:10;
 ctx.twin(()=>{let v,e;turning(ctx,1,1,()=>{
  g.lathe(O,[[1.02,.002],[1.0,.0085],[.955,.0095],[.93,.004],[.90,-.014],[.87,-.020]].map(([q,o])=>[q*R,o]),{segs:n,c,m:CHROME});
  g.lathe(O,[[.87,-.020],[.83,-.060],[.60,-.070],[.30,-.060],[.26,-.046],[.0005,-.046]].map(([q,o])=>[q*R,o]),{segs:n,c:k,m:enamel});
  g.lathe(O,[[.15,-.046],[.14,-.030],[.10,-.024],[.0005,-.024]].map(([q,o])=>[q*R,o]),{segs:hero?20:10,c:lin('#9a9da1'),m:METAL});v=g.n;
  if(hi)for(let j=0;j<10;j++){const a=j*Math.PI/5,p=[O[0],O[1]+.70*R*Math.cos(a),O[2]+.70*R*Math.sin(a)];g.lathe(p,[[.024,-.068],[.022,-.054],[.014,-.048],[.0005,-.047]],{segs:hero?10:6,c,m:CHROME});}e=g.n;
 });for(let i=v;i<e;i++)g.v[i*STRIDE+16]+=.1;}); // (the studs give way to the blur of a turning wheel)
};
// White rubber on the tread and the wall one sees, as on the cars of 2009; the wall that faces the car stays black.
export const whiteTyres=({g},{tyre,RUBBER,C})=>{
 const v=g.v,w=lin('#efeae4'),m=C(.62,.03,.10),is=o=>v[o+16]>.5&&v[o+16]<2.5&&v[o+9]===RUBBER[0]&&tyre.every((q,j)=>Math.abs(q-v[o+6+j])<1e-4),inner=[9,9,9],made=new Map();
 for(let o=0;o<v.length;o+=STRIDE)if(is(o)){const k=Math.floor(v[o+16]);inner[k]=Math.min(inner[k],Math.abs(v[o]));}
 const turn=i=>{if(!made.has(i)){const o=i*STRIDE,q=v.slice(o,o+STRIDE);q.splice(6,7,...w,...m);made.set(i,g.n);v.push(...q);g.n=v.length/STRIDE;}return made.get(i);};
 for(let t=0;t<g.i.length;t+=3){const q=[0,1,2].map(j=>g.i[t+j]*STRIDE);if(q.every(is)&&q.some(o=>Math.abs(v[o])>inner[Math.floor(v[o+16])]+.021))for(let j=0;j<3;j++)g.i[t+j]=turn(g.i[t+j]);}
};

const B='employee-1996-drag-bus-white',D='employee-1998-00026',white=lin('#f1f1e8');
const buses=donorPack([{pack:flipBus,car:'cvbus',shape:busShape(),cars:{[B]:{shape:{cap:white,shelf:white,trimming:['#1f5a35','#2b2c30']},wheel:{...bare,front:{...bare}},
 after:several(rims('street',{axles:[0],cap:'#8a8d91'}),studded,glazed('#3c4244',.80))}}}]);

// ---- the milk van, in the body of its convention siblings ----
export const vanShape={trimming:['#1b1c1e','#26282b']};
const van=dairy({glass:'#101312',dark:true,shape:vanShape});
const gold=rims('street',{c:'#c9992e',cap:'#3a3c3f'});
const vans=donorPack([{pack:dairyPack,car:'milkvan',shape:van.shape,drop:van.drop,cars:{[D]:{wheel:{...bare,tone:'#c69a32'},after:several(van.after,gold)}}}]);

export const join=(...packs)=>({shapes:Object.assign({},...packs.map(p=>p.shapes)),wheels:Object.assign({},...packs.map(p=>p.wheels)),features:kit=>Object.assign({},...packs.map(p=>p.features(kit))),openers:(kit,api)=>Object.assign({},...packs.map(p=>p.openers(kit,api)))});
const both=join(buses,vans);
export const pack={...both,openers:(kit,api)=>({[B]:tipUp(kit,api)})};
