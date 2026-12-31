// Twenty-six cars of one maker's five divisions, of 1966 to 1971, in the 100% series: on the hand-drawn bodies that the garage has for the
// same cars or their nearest relations, each in the trim of the casting. The Chevelles of 1970 and 1971 and the Buicks share the shell of
// the Oldsmobile, as the cars did, and have their own faces and tails here; the Trans Am has a face of its own. From photographs of the
// castings; no scans, no third-party meshes, no marks.
import {pack as chevelle69} from './road18j.js?v=4';
import {pack as goat} from './road09g.js?v=4';
import {shapeNova,partsNova,bayNova,louvres,LIDN} from './roadnova70.js?v=1';
import {pack as monte} from './road10q.js?v=4';
import {pack as firebird} from './road18f.js?v=2';
import {pack as hotbird} from './road08f.js?v=3';
import {shape70,parts70,bay70,bay71,LOW71} from './roadchevelle.js?v=2';
import {shapeOlds,partsOlds,shapeBuick,partsBuick,bayA,LIDA,LIFTA} from './roadabody.js?v=1';
import {lin} from './mesh.js?v=5';
import {alike,recoat,sift} from './road100-fine.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {mix,unit,smooth,DEEP,seats,redLine,lip,hump,lamp,five,six,onLid,rings,iron} from './road100-trim.js?v=1';

const dark=seats('#1c1d1f','#2b2c2f'),pale=seats('#e9e6dd','#d6d2c8'),SATIN=[.42,.1,.35];
const all=(...f)=>(...a)=>{for(const g of f)g(...a);},any=(...f)=>(...a)=>f.some(g=>g(...a));
const within=(x0,x1,y0,y1,d0,d1)=>p=>p.every(([x,y,d])=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1);
// Fewer lines along the body than on the donor: there is more to pay for in the open bay.
const FEW=[[0,.05,.11,.20,.31,.44,.58,.72,.86,1],[0,.09,.21,.37,.55,.73,.88,1]];

// A bright line along the sill for the views from far off, where the donors carry none.
const sill=(y,near)=>(ctx,{range,CHROME,steel})=>{const {line,side,twin,hi,G,S}=ctx;if(hi&&!near)return;twin(()=>line(side,range(6,t=>[mix(S.front+.44,S.front+G.WB-.44,t),y]),.011,steel,CHROME,.005));};

// ---- pieces of a face: a dark opening with bars, a lamp in a plate ----
const mouth=(rows,{bars=0,y0,y1,x1,c=[.30,.31,.33],rim=.010,body}={})=>(ctx,kit)=>{const {blob,line,prow,twin,close,hi,hero,paint,PAINT}=ctx,{C,METAL,CHROME,steel}=kit;twin(()=>{
 blob(prow,rows,DEEP,C(...SATIN),.003,{n:hero?18:close?12:hi?8:4,across:4,r0:rows[0][0]<0?0:.014,r1:.014,rim:!hi?null:body?[rim,paint,PAINT,.024]:[rim,steel,CHROME,.018]});
 if(hi&&bars)for(let j=0;j<(close?bars:Math.ceil(bars/2));j++){const y=mix(y0,y1,j/((close?bars:Math.ceil(bars/2))-1));line(prow,[[Math.max(0,rows[0][0]+.012),y],[x1*.5,y],[x1,y]],close?.0036:.006,c,METAL,.011);}});};
// Lamps in the bumper at the tail, or over it. rows as for blob; the frame is bright.
const tail=(rows,l=.008,{plain,c=[.74,.030,.022]}={})=>(ctx,{LIGHT,CHROME,steel})=>{const {blob,stern,twin,close,hi}=ctx;twin(()=>blob(stern,rows,c,LIGHT,l,{n:close?10:5,across:3,r0:.010,r1:.012,rim:!hi||plain?null:[.009,steel,CHROME,l+.006]}));};
const bumper=(y0,y1,l=.034)=>(ctx,{CHROME,steel})=>{const {blob,stern,twin,close,hi,hero}=ctx;twin(()=>blob(stern,[[-.02,y0,y1],[.760,y0,y1],[.830,y0+.016,y1-.016]],steel,CHROME,l,{n:hero?20:close?14:hi?10:4,across:hi?6:3,r0:0,r1:.040,rim:!hi?null:[.016,steel,CHROME,.012]}));};

// A blade that stands off the boot on two feet; its ends turn up.
const wing=({d0=4.70,d1=4.93,x1=.74,h=.105,up=.030,ink,top}={})=>(ctx,{range,grid,C})=>{
 const {g,PAINT,bonnet,dz,twin,hero,close,hi,far}=ctx,c=ink||ctx.paint,m=ink?C(.30,.2,.5):PAINT,n=hero?14:close?9:hi?5:2,B=bonnet(mix(d0,d1,.4),.30)[1]+h;
 const at=(t,j)=>{const x=x1*t,u=up*smooth((t-.80)/.20),k=[[0,0],[.03,.012],[.40,.018],[.97,.022],[1,.014],[.60,-.006],[.10,-.008],[0,0]][j];return [x,B+u+k[1]*(1-.25*smooth((t-.9)/.1)),dz(mix(d0,d1,k[0]))];};
 twin(()=>{grid(g,range(n,t=>range(7,j=>at(t,Math.round(j*7)))),c,m,true);if(top)grid(g,range(n,t=>[1,2,3].map(j=>{const p=at(t*.985,j);return [p[0],p[1]+.002,p[2]];})),top,C(...SATIN),true);
  if(!far)grid(g,[range(7,j=>at(1,Math.round(j*7))),range(7,()=>at(1,5))],c,m,true);
  if(hi)for(const x of [.47]){const y=bonnet(d0+.10,x)[1]-.01;g.loft([[-.075,.8],[.075,1]].map(([o,k])=>({z:dz(mix(d0,d1,.50)+o),x,w:.030*k,bot:y,top:B+.004,e:4})),{seg:close?10:6,sub:1,c,m});}});
};

// ---- 1969, Chevelle: no vents in the lid ----
const vents69=(p,c)=>within(.09,.33,.84,1.05,1.17,1.43)(p);
// (the dark panel at the tail closes where the plate stood)
const blank=(y,h,l,own)=>(ctx,{C,tint})=>{const {blob,stern,close,hi,twin}=ctx;if(hi)twin(()=>blob(stern,[[-.02,y-h,y+h],[.150,y-h,y+h],[.170,y-h*.9,y+h*.9]],own?tint(ctx.paint,.14):[.010,.011,.013],C(...SATIN),l,{n:close?8:4,across:3,r0:0,r1:.002}));};
// ---- 1969, the Oldsmobile, and 1971, the Buick: the shells of roadabody.js ----
const HA=[7,0,.870+LIFTA,LIDA],abody={shapes:{olds:shapeOlds,buick:shapeBuick},wheels:{},features:kit=>({olds:ctx=>partsOlds()(ctx,kit),buick:ctx=>partsBuick()(ctx,kit)}),openers:(kit,api)=>({olds:bayA(kit,api),buick:bayA(kit,api)})};
// A block that stands on the lid, open ahead on both sides of a slot down its front half; behind the slot it closes and runs out to a point.
const block=(ctx,{range,grid,grille,pair})=>{const {g,paint,PAINT,bonnet,dz,hi,close,far}=ctx,D0=.470,D1=.880,D2=1.120,D3=1.360,H=.066,on=(d,x,l)=>[x,bonnet(d,x)[1]+l,dz(d)],n=close?6:hi?3:2;
 const sec=(d,x0,x1,k)=>[[x0,0],[x0+.006,k*.86],[x0+.018,k],[mix(x0,x1,.5),k*1.03],[x1-.022,k],[x1-.006,k*.80],[x1+.004,-.004]].map(([x,l])=>on(d,Math.max(0,x),l));
 pair(g,()=>{grid(g,range(n,t=>sec(mix(D0,D1,t),.082,.318,H)),paint,PAINT,false);
  grid(g,[...range(n,t=>[mix(D1,D2,t),1,1]),...range(n,t=>[mix(D2,D3,t),1-t*.93,1-.85*smooth(t)]).slice(1)].map(([d,w,k])=>sec(d,0,.318*w,H*k).map((p,i)=>i<3?on(d,i*.02*w,H*k*1.02):p)),paint,PAINT,false);
  if(!far)grid(g,[sec(D0,.082,.318,H),sec(D0+.002,.096,.302,H*.78),sec(D0+.050,.100,.298,H*.60)],[.006,.007,.008],grille,true);
  if(!far)grid(g,[0,1].map(v=>range(3,u=>on(D1+.001,.082*u,H*v*.98))),paint,PAINT,true);});};
const slotted=onLid(block,HA),pair=onLid(hump(.800,1.220,.082,.040,{x:.160,k:.80}),HA);
// ---- 1970 and 1971, Chevelle: the shell of roadchevelle.js, tall on its wheels as '70, down on them and with its own face and tail as '71 ----
const chevelles={shapes:{c70:shape70(),c71:shape70(.085,LOW71)},wheels:{},features:kit=>({c70:ctx=>parts70({bright:true})(ctx,kit),c71:ctx=>parts70({h:LOW71,year:71,bright:true})(ctx,kit)}),openers:(kit,api)=>({c70:bay70(kit,api),c71:bay71(kit,api)})};
// a band of bright metal round each opening: [axle, height of its middle, radius], and along the sill at y
const brows=(r,y,w=.0110,c='#d7d8d2')=>(ctx,{range,CHROME})=>{const {line,side,twin,hi,close,G,S}=ctx,A=S.front,Z=A+G.WB;if(!hi)return;
 twin(()=>{for(const [d,h,R] of [[A,G.rF+S.arches[0][1],S.arches[0][0]+r],[Z,G.rR+S.arches[1][1],S.arches[1][0]+r]]){const e=Math.asin(Math.min(1,Math.max(-1,(h-S.hem(d,0)-.02)/R)));line(side,range(close?20:12,t=>{const a=Math.PI+e-(Math.PI+2*e)*t;return [d+R*Math.cos(a),h+R*Math.sin(a)];}),w,lin(c),CHROME,.009);}
  if(y)line(side,range(close?5:3,t=>[mix(A+.440,Z-.440,t),y]),w,lin(c),CHROME,.004);});};
// ---- 1966 and 1967 ----
const white67=(p,c)=>alike(c.slice(0,3),[.84,.83,.79])&&p.every(q=>q[1]<.72);
// ---- the plain one of 1970 (roadnova70.js) ----
const nova={shapes:{nova70:shapeNova},wheels:{},features:kit=>({nova70:ctx=>partsNova(ctx,kit)}),openers:(kit,api)=>({nova70:bayNova(kit,api)})},lattice=onLid(louvres,[7,0,.900,LIDN]);

// ---- lowriders: wire wheels of thirteen inches in small openings ----
const wires={count:20,width:.0034,lip:.014,twist:0,dish:.012,lace:1,polished:true,bright:true,cap:'#d9dbdc',tone:'#d8dadb',wall:[.030,.018],holes:undefined,taper:undefined,hub:undefined};
const gold={...wires,cap:'#d5b96a',tone:'#c9a552'};
const low={arches:[[.318,-.016,0,1],[.318,-.016,0,1]],cuts:FEW};
const white70=(p,c)=>alike(c.slice(0,3),[.80,.80,.78])&&p.every(q=>q[1]<.70);
// The body goes up on its springs: wheels, axles and arms stay on the ground, everything else rises with the shell.
const bounce=(kit,{tools,moving})=>({monte70:c=>{
 const {C,CHROME,pair}=kit,{g,G,S}=c,{box,rod,drum}=tools(c),black=lin('#16191b'),steel=lin('#c6c8c7'),cast=lin('#4b4d50'),mat=C(.68,.12,.08);
 for(let i=0;i<g.n;i++){const o=i*17,f=g.v[o+16];if(f===3)g.v[o+16]=22.5;else if(f<.5){g.v[o+13]=g.v[o+14]=g.v[o+15]=0;g.v[o+16]=19.5;}}
 const link=(r,fn)=>{const v=g.n;fn();for(let i=v;i<g.n;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=r-.07;g.v[o+15]=0;g.v[o+16]=20.5;}};
 for(const [d,r,track] of [[S.front,G.rF,G.trackF],[S.front+G.WB,G.rR,G.trackR]]){rod([[-track*.44,r,d],[track*.44,r,d]],.048,cast,mat,12);drum([0,r,d],'x',[[.08,-.17],[.13,-.11],[.13,.11],[.08,.17]],black,mat,16);
  pair(g,()=>{const x=track*.39;rod([[x,r,d],[x-.15,r-.06,d-.26]],.036,black,mat,9);for(const o of [-.15,.15])link(r,()=>rod([[x,r-.07,d+o],[x-.22,r+.12,d+o*1.9]],.034,cast,mat,10));
   rod([[x-.10,r-.06,d],[x-.10,r+.04,d]],.078,black,mat,14);link(r,()=>rod([[x-.10,r+.03,d],[x-.10,r+.15,d]],.034,steel,CHROME,12));});}
 moving(c,[19,0,0,0],()=>{box(0,.23,S.length*.50,.88,.10,S.length*.69,black,mat);for(const x of [-.35,.35])box(x,.30,S.length*.49,.10,.12,S.length*.63,cast,mat);});
}});

// ---- 1968, the open one: two rows of three bright vents behind the door ----
const gills=(ctx,{CHROME,steel,grid})=>{
 const {g,dz,twin,hi}=ctx;if(!hi)return;const R=(d,h)=>mix(.904,.924,unit((d-3.10)/.35))+.010*Math.exp(-(((h-.70)/.045)**2))-.060*unit((.70-h)/.36)**1.7;
 twin(()=>{for(const y of [.545,.660])for(let j=0;j<3;j++){const d=3.075+j*.046;grid(g,[0,.25,.75,1].map((u,i)=>[0,1].map(v=>{const h=y+v*.082;return [R(d,h)+(i%3?.013:-.002),h,dz(d+u*.028-v*.012)];})),steel,CHROME,false);}});
};

// The hide of the donor, sky blue, in the casting's own colour; plain walls on the tyres of the later two.
const hide=(a,b)=>(ctx,kit)=>{for(const [c,to] of [[[.215,.455,.720],a],[[.120,.290,.500],b]])recoat(ctx,0,(p,q)=>alike(q,c),lin(to),kit.C(.55,.03,.05));};
// (the lid of the donor is a run of vertices; it is marked here, before the parts left out are cleared away and the count shifts)
const mark=ctx=>{const [a,b]=ctx.frame,{g,G}=ctx;if(ctx.hero)for(let i=a;i<b;i++){const o=i*17;g.v[o+13]=0;g.v[o+14]=.950;g.v[o+15]=G.z0+1.640;g.v[o+16]=7.5;}ctx.frame=[0,0];
 // (from far off the linings of the openings, a few flat pieces there, would cut through the tyre)
 if(!ctx.close)sift(ctx,0,(p,c)=>c[0]<.03&&c[2]<.03&&p.every(([x,y,d])=>x>.55&&x<.93&&y>.34&&y<.72&&(d>.45&&d<1.32||d>3.10&&d<4.20)));};
const thread=(p,c)=>alike(c.slice(0,3),[.50,.022,.012])&&p.every(([x,y])=>x>.60&&y<.72);
// ---- 1970, the Trans Am: two openings in the painted nose, one round lamp a side ----
const nose77=p=>p.every(([x,y,d])=>d<.60&&y<.665),deck77=p=>p.every(([x,y,d])=>d>4.66&&y>.765),slats77=within(.80,1.2,.54,.72,1.46,1.71);
const faceTA=all(mouth([[.058,.412,.606],[.084,.396,.622],[.420,.402,.612],[.446,.420,.592]],{bars:5,y0:.432,y1:.586,x1:.430,rim:.017,body:true}),
 (ctx,kit)=>{const {twin,prow,blob,side,hi,close,paint,PAINT,line}=ctx,{C,LENS,CHROME,steel}=kit,amber=[.98,.36,.02];
  if(hi)twin(()=>{blob(prow,[[.200,.326,.366],[.212,.320,.372],[.530,.322,.370],[.545,.328,.364]],DEEP,C(...SATIN),.003,{n:close?10:5,across:3,r0:.010,r1:.010});
   for(const y of [.500,.535])blob(side,[[.215,y,y+.016],[.225,y-.004,y+.020],[.335,y-.004,y+.020],[.345,y,y+.016]],amber,LENS,.008,{n:5,across:2,r0:.005,r1:.005,rim:[.004,steel,CHROME,.010]});
   // (a scalloped vent low on the wing)
   blob(side,[[1.480,.440,.580],[1.494,.432,.590],[1.560,.460,.580],[1.600,.510,.560]],DEEP,C(...SATIN),.004,{n:close?9:5,across:3,r0:.008,r1:.004,rim:[.007,paint,PAINT,.014]});});
  },lamp(.628,.512,.088,.014),
 // (the split bumper: a bright corner on each side of the tail)
 (ctx,{CHROME,steel})=>{const {twin,stern,line,hi,close}=ctx;if(!hi)return;twin(()=>{line(stern,[[.200,.545],[.300,.520],[.600,.512],[.800,.520]],close?.020:.018,steel,CHROME,.030);});});
const shakerTA=c=>ctx=>recoat(ctx,0,([x,y,d],q)=>x<.215&&y>.80&&d>1.02&&d<1.575&&alike(q,ctx.paint),lin(c),ctx.PAINT);
const lipTA=lip(4.60,4.90,.80,.062,.016);
const bird77=(c,more)=>({open:true,after:all(faceTA,lipTA,shakerTA(c)),...more});

const goats={pack:goat,car:'goat67',drop:white67,wheel:five,bay:iron};
export const pack=donorPack([
 {pack:chevelle69,car:'chevelle69',shape:dark,drop:any(redLine,vents69),wheel:five,bay:iron,after:all(blank(.668,.056,.0062),sill(.262)),cars:{'100-26797':{open:true},'100-54541':{open:true,shape:{cabin:{paint:'#17181a',matt:true}}},'hundred-m1678':{open:true,shape:seats('#ece4d2','#c8611f')}}},
 // (the two specials carry a blade in the body's colour, the black one a black blade)
 {pack:abody,car:'olds',shape:dark,wheel:six,bay:slotted.bay,cars:{
  '100-24559':{open:true,after:all(slotted.after,wing({d0:4.620,d1:4.840,x1:.77,h:.120,ink:lin('#141517')}),brows(.012,.262,.0110,'#cfd2d4'))},'100-26266-olds':{open:true,after:all(slotted.after,wing({d0:4.620,d1:4.840,x1:.77,h:.120}))},'100-20795-442':{open:true,after:all(slotted.after,wing({d0:4.620,d1:4.840,x1:.77,h:.120}))}}},
 {pack:abody,car:'buick',shape:dark,wheel:five,bay:pair.bay,cars:{'100-54529':{open:true,after:all(pair.after,wing({d0:4.640,d1:4.900,x1:.80,h:.095,up:-.045,top:lin('#17181a')}),brows(.012))},'100-29778-gsx':{open:true,after:all(pair.after,wing({d0:4.640,d1:4.900,x1:.80,h:.095,up:-.045,ink:lin('#17181a')}),brows(.012))}}},
 {pack:chevelles,car:'c70',wheel:five,after:brows(.012,.350),cars:{'100-b2277-green':{shape:dark},'100-b2277-red':{shape:dark}}},
 {pack:chevelles,car:'c71',wheel:five,after:brows(.012),bay:iron,cars:{'100-57339':{open:true,shape:dark},'100-29778-chevelle':{open:true,shape:pale}}},
 {...goats,cars:{'hundred-j2811':{open:true,shape:pale},'100-b2276-aqua':{shape:dark,after:rings},'100-b2276-black':{shape:dark,after:rings}}},
 {pack:nova,car:'nova70',wheel:five,after:lattice.after,bay:lattice.bay,cars:{'hundred-m1679':{open:true}}},
 {pack:{...monte,openers:bounce},car:'monte70',shape:low,drop:white70,after:blank(.705,.048,.0058,true),cars:{'100-24053':{wheel:wires,shape:seats('#a9b23c','#8c9340')},
  '100-20973-monte':{open:true,wheel:gold,shape:{...seats('#dfdfd4','#8eaa92'),cabin:{paint:'#a9542d'}}},'100-26778-monte-purple':{open:true,wheel:gold,shape:seats('#b59668','#9d815f')},'100-26778-monte-yellow':{open:true,wheel:gold,shape:seats('#486e36','#395928')}}},
 {pack:firebird,car:'firebird',after:all(mark,gills),wheel:five,bay:iron,cars:{'100-firebird-22055-green':{open:true,after:hide('#e2dcbe','#c3ba90')},'100-56579-blue':{open:true,after:hide('#232427','#17181a'),drop:thread},'100-56579-green':{open:true,after:hide('#232427','#17181a'),drop:thread}}},
 {pack:hotbird,car:'hotbird',shape:{cuts:FEW},drop:any(redLine,nose77,deck77,slats77),wheel:five,bay:iron,cars:{'100-29691-firebird':bird77('#eceae2',{shape:pale}),'100-29692-firebird':bird77('#c9a63c',{shape:dark}),'hundred-j2819':bird77('#2f74c4',{shape:pale})}},
]);
