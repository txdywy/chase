// JCP47 1967 Ferrari 330 P4 #3, Elite 64 physical Rosso Corsa edition.
// The earlier independently reconstructed P4 shell supplies body stations;
// this physical variant modifies the authentic gold rims, clear lights,
// rear clamshell hinge (forward pivot), red base and spare tyre.
import{pack as base}from'./road25.js?v=1';
import{donorPack}from'./road100-donor.js?v=2';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='elite-jcp47',wheel={...base.wheels.p4,tone:'#ba8b32',cap:'#c7a04b',polished:false,bright:false,unpolished:true,count:5,width:.034,lip:.024,dish:.030,capRadius:.045};
const shape={trimming:['#1c1b1b','#a52a25',true],cabin:{chrome:true,trim:.013,header:.062,margin:[.96,.78]},shoulder:[.17,.132],fairing:.13};
const after=(ctx,kit,tools,first)=>{const{g,G,hi,close,hero,paint,PAINT,dz,prow,stern,bonnet,side,twin,line,blob}=ctx,{C,LENS,LIGHT,CHROME,steel,grid,range}=kit;
 const dark=[.012,.014,.016],satin=C(.42,.1,.35);
 // The real prototype has a separate chrome rim embedded in its headlamp
 // cover. Leave original shape topology intact but rebuild large clear surface.
 if(hi)twin(()=>{const deck=(x,d,l)=>bonnet(d,x,l);blob(deck,[[.60,.205,.345],[.655,.126,.455],[.731,.133,.469],[.801,.201,.397]], [.18,.20,.21],LENS,.006,{n:close?24:10,across:5,r0:.025,r1:.027,rim:[.005,steel,CHROME,.005]});for(const [x,d,r]of [[.677,.24,.052],[.714,.35,.044]])grid(g,range(close?20:9,u=>[1,.65,0].map(q=>{let a=u*2*Math.PI;return deck(x+r*q*Math.cos(a),d+r*q*Math.sin(a),.014+.011*(1-q*q));})),[.82,.84,.85],LENS);});
 // Dark not red tyres: discard RLC redline and place native red die-cast base.
 for(let i=first;i<g.n;i++){const o=i*STRIDE,v=g.v,yy=v[o+1],x=Math.abs(v[o]),d=v[o+2]-G.z0;
  if(yy<.15&&x<.66&&d>1.30&&d<3.40&&v[o+16]===0){v[o+6]=paint[0];v[o+7]=paint[1];v[o+8]=paint[2];v[o+9]=PAINT[0];v[o+10]=PAINT[1];v[o+11]=PAINT[2];v[o+12]=PAINT[3];}}
};
const donor=donorPack([{pack:base,car:'p4',shape,wheel,drop:(p,c)=>c[0]>.50&&c[1]<.05&&c[2]<.05&&p.every(([x,y,d])=>Math.abs(x)>.69&&(Math.abs(d-.905)<.40||Math.abs(d-3.26)<.40)),cars:{[key]:{open:true,after}}}]);
export const pack={...donor,openers:(kit,api)=>{
 const hinge=[10,0,.665,2.40];
 // RLC tool hinged the shell rearwards. Mattel JCP47 opens forward from
 // the bulkhead behind the cabin, while the lower rear chassis stays put.
 const mod={...api,carve:(ctx,rules,k)=>{
  // The generic donor contains dark wheel-well liners and under-floor grids.
  // They are chassis components, not part of the hinged die-cast exterior.
  // Discard those duplicate internal surfaces across the rear cover split.
  const {g,G}=ctx,sourceI=g.i.slice(),row=i=>g.v.slice(i*STRIDE,i*STRIDE+STRIDE);
  const liner=(c,t)=>{if(t>=ctx.eliteP4BodyEnd||c[2]<2.33||c[1]<.275)return false;const a=sourceI.slice(t,t+3).map(row);
    return a.every(v=>v[6]<.055&&v[7]<.055&&v[8]<.055)&&a.every(v=>Math.abs(v[0])>.42)&&a.some(v=>Math.abs(v[2]-G.zr)<.40);};
  const transformed=rules.map(r=>{const out={...r};if(r.hinge){out.hinge=hinge;if(Array.isArray(r.cut))out.cut=[...r.cut,[0,-1,0,-.275]];if(r.back)out.back=(v,t)=>v[4]>.5?r.back(v,t):null;}
    if(r.rest)out.rest=hinge;return out;});
  api.carve(ctx,[{pick:liner},...transformed],k);
 }};
 const run=donor.openers(kit,mod)[key];return{[key]:(ctx,parts)=>{ctx.eliteP4BodyEnd=parts.cabin;run(ctx,parts);delete ctx.eliteP4BodyEnd;const{g,G,S,dz,bonnet,side,paint,PAINT,B}=ctx,{drum,rod}=api.tools(ctx),{grid,range,pair}=kit,C=kit.C,metal=[.67,.49,.20],black=[.018,.019,.021],rubber=kit.rubber;
 // Continuous die-cast inner skin independently laid out along the same arch,
 // not a second set of chassis triangles or individual clipped backs.
 const E=2.40,L=G.L,Z=S.front+G.WB,R=G.rR+(S.clearance||.034),hub=G.rR,skin=paint.map(v=>v*.72);
 const lerp=(a,b,t)=>a+(b-a)*t,station=[E,L,Z-R-.018,Z-R,Z+R,Z+R+.018,...S.body.map(x=>x[0]),...range(32,t=>lerp(E,L,t)),...range(24,t=>Z-R*Math.cos(t*Math.PI))].filter(d=>d>=E&&d<=L).sort((a,b)=>a-b).filter((d,i,ds)=>!i||d-ds[i-1]>.0004);
 const lip=d=>{let {w,yh}=B(d),[rx,ry]=S.shoulderAt(d);return {x:w-rx,y:yh-ry,yh};};
 const lower=d=>{const k=Math.abs(d-Z)/R,a=k<=1?hub+Math.sqrt(Math.max(0,R*R-(d-Z)*(d-Z))):S.sill;return Math.min(lip(d).y-.008,Math.max(.276,S.hem(d,a)));};
 const inset=(d,y)=>{const a=side(d,y);return[a[0]-.065,a[1],a[2]];};
 api.moving(ctx,hinge,()=>pair(g,()=>{
  // Inward-facing single curved fender skin, arch return, and bottom of
  // the outer shoulder. The physical rear window remains an open inset.
  grid(g,station.map(d=>range(7,t=>inset(d,lerp(lip(d).y,lower(d),t)))),skin,PAINT,true);
  // The original curved deck remains the outer skin (only its genuine
  // top-facing lacquer has a back). No second shoulder layer intersects it.

 }));
 // Actual spare hangs horizontally just behind the V12 over the transaxle.
 const D=3.74,Y=.62;drum([0,Y,D],'y',[[.17,-.075],[.265,-.071],[.303,-.054],[.307,.054],[.267,.074],[.17,.075]],black,rubber,34);drum([0,Y,D],'y',[[.172,.077],[.155,.082],[.061,.081],[.033,.091],[.0005,.091]],metal,C(.28,.58,.45),28);
 for(let j=0;j<5;j++){let a=j*Math.PI*2/5;rod([[.035*Math.cos(a),Y+.087,D+.035*Math.sin(a)],[.15*Math.cos(a),Y+.081,D+.15*Math.sin(a)]],.015,metal,C(.24,.66,.4),6);}
 }};
}};
