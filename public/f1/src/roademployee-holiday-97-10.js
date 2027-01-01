// Five documented physical Mattel employee Holiday castings, separately
// identified from the corresponding regular RLC and mainline releases.
// Related period castings provide cross sections; the original wheel sets,
// body finish, artwork, tinted glazing and genuine movable mechanisms below
// are individual to each source SKU.
import{pack as rocket}from'./road14e.js?v=2';import{pack as ford}from'./road03b.js?v=2';
import{pack as coupe}from'./road04d.js?v=3';import{pack as holiday}from'./roademployee-holiday-96-98.js?v=2';
import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{mix}from'./road100-trim.js?v=1';
const R='employee-2000-00003',D='employee-2010-w1326',B='employee-2009-p9116',F='employee-1997-fat-fendered-40-white',T='employee-1999-00002';
const bus='employee-1996-drag-bus-white',dairy='employee-1998-00026';
const entries={[R]:{pack:rocket,key:'rocketoil'},[D]:{pack:holiday,key:dairy},[B]:{pack:holiday,key:bus},[F]:{pack:coupe,key:'coupe40'},[T]:{pack:ford,key:'panel56'}};
const chrome='#c6c8c9',red='#ad1628',redGlass='#b52d35',silver=lin('#c7c9c8'),green=lin('#23774b'),copper=lin('#bc8e42'),gloss=lin('#e4e5df');
const shapes=Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,{...e.pack.shapes[e.key],...(k===B?{cap:lin(chrome),shelf:lin(chrome)}:{}),cabin:{...e.pack.shapes[e.key].cabin,...(k===B||k===F?{glassTint:redGlass}:k===D?{glassTint:'#a6b0a9'}:k===R||k===T?{glassTint:'#d9ae43'}:{})},
 trimming:k===D?['#e4e2dc','#d5d4cd',true]:k===B?['#bfc2c2','#bfc2c2',true]:k===F?['#b21f31','#931a2a',true]:k===R?['#a3a3a0','#a2a2a0',true]:['#bd923f','#b48b39',true]}]));
const mag={count:5,width:.033,twist:0,lip:.025,dish:.028,hub:true,polished:true,bright:false,taper:[1.12,.92,.95,1.2],cap:'#cdd0ce',tone:'#c1c2bf'};
const wheels=Object.fromEntries(Object.entries(entries).map(([k,e])=>{let base=e.pack.wheels[e.key];return[k,k===B?{...base,...mag,tone:red,cap:'#cf293b',holes:undefined,wall:[.112,.066],front:{...base.front,...mag,tone:red,cap:'#cf293b',holes:undefined,wall:[.041,.036]}}:
 k===D?{...base,...mag,wall:[.020,.037],tone:'#e7e6df',cap:'#e1dfd7'}:
 k===F?{...base,...mag,holes:[.094,.024],lip:.022,dish:.022,cap:'#bfc0bd',tone:'#bcbfbb'}:
 k===T?{...base,...mag,tone:'#c99d38',cap:'#d2ae58',front:{...mag,tone:'#c99d38',cap:'#d2ae58'},holes:undefined}:base]}));
function recolor(ctx,kit,k){
 const{g,G,paint,hero}=ctx;const redline=[[.72,.016,.020],[.74,.016,.020],[.65,.030,.030]];
 // Native sidewall ring of later donor edition is removed where the physical
 // original employee issue used gold Real Riders or broad whitewalls.
 if([B,F,T].includes(k)){const kept=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{let o=j*STRIDE;return g.v[o+16]>.5&&g.v[o+16]<2.1&&redline.some(c=>c.every((p,m)=>Math.abs(p-g.v[o+6+m])<1e-6));}))continue;kept.push(...q);}g.i=kept;}
 for(let i=0;i<g.v.length;i+=STRIDE){const v=g.v,flag=v[i+16],kind=v[i+9],d=v[i+2]-G.z0,y=v[i+1],x=Math.abs(v[i]),c=v.slice(i+6,i+9);
  if(flag===0&&kind===K.GLASS){const col=lin(k===B||k===F?redGlass:k===R||k===T?'#dbc64e':'#a6b0a9');for(let j=0;j<3;j++)v[i+6+j]=col[j];v[i+11]=k===B||k===F?.89:k===R||k===T?.87:.12;}
  if(k===R&&flag===0&&kind===K.COLOR&&v[i+12]>.99){
   // The silver lower casting and its sweeping skirts are separate from
   // metallic forest-green upper shell, using the real cast panel boundary.
   const isHull=[.86,.78].some(f=>kit.tint(paint,f).every((q,j)=>Math.abs(q-c[j])<1e-5));
   const isBelt=kit.tint(paint,.94).every((q,j)=>Math.abs(q-c[j])<1e-5);
   if(isHull||isBelt){for(let j=0;j<3;j++)v[i+6+j]=silver[j]*(isBelt?.94:1);v[i+10]=.27;v[i+11]=.065;v[i+12]=1;}
  }
  if(k===T&&flag===0&&((kind===K.METAL&&y<.62)||(kind===K.COLOR&&d>1.55&&d<2.57&&x<.56&&y>.55&&y<1.6&&v[i+12]<.9))){
   for(let j=0;j<3;j++)v[i+6+j]=copper[j];v[i+9]=K.METAL;v[i+10]=.28;v[i+11]=.80;v[i+12]=.30;
  }
  // Actual white upholstered 2010 Dairy Delivery, not black 1998 trim.
  if(k===D&&flag===0&&kind===K.COLOR&&d>1.35&&d<2.72&&x<.59&&y>.44&&y<1.39&&c.every(p=>p<.12)){for(let j=0;j<3;j++)v[i+6+j]=gloss[j];v[i+10]=.70;v[i+11]=.02;v[i+12]=.16;}
  if(k===B&&flag===0&&kind===K.COLOR&&d>.30&&d<2.25&&x<.57&&y>.45&&y<1.42&&c.every(p=>p<.12)){for(let j=0;j<3;j++)v[i+6+j]=silver[j];v[i+10]=.36;v[i+11]=.55;v[i+12]=.22;}
 }
 // Original 1997 white casting has no modern RLC license-plate wording.
 // Original 1999 truck likewise has blank chrome rear, not PANEL 56.
 if((k===F||k===T)&&hero){const out=[];let threshold=k===T?ctx.stern(0,.56,.018)[2]-G.z0-.006:G.L-.085;const y0=k===T?.512:.528,y1=k===T?.61:.728;
  for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{let o=j*STRIDE;return g.v[o+16]===0&&g.v[o+2]-G.z0>threshold&&Math.abs(g.v[o])<.153&&g.v[o+1]>y0&&g.v[o+1]<y1;}))continue;out.push(...q);}g.i=out;
 }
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
export const pack={shapes,wheels,features:kit=>Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,ctx=>{e.pack.features(kit)[e.key](ctx);recolor(ctx,kit,k);} ])),
 openers:(kit,api)=>({[R]:(ctx,parts)=>rocket.openers(kit,api).rocketoil(ctx,parts),
 [B]:(ctx,parts)=>holiday.openers(kit,api)[bus](ctx,parts),[T]:(ctx,parts)=>truckOpen(ctx,parts,kit,api)})};
