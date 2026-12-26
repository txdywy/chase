// Twenty-seven American cars of the fifties in the 100% series, on the hand-drawn bodies that the garage has for the same cars:
// the long Mercurys of 1951 and 1949, the Ford of 1949, the Chevrolets of 1955, 1956 and 1957 with their estates. Each in the trim of the
// casting: its wheels, side windows, bright strips and what stands on its bonnet. From photographs of the castings; no scans, no third-party
// meshes, no makers' marks.
import {pack as merc} from './road06b.js?v=1';
import {pack as box49} from './road02b.js?v=1';
import {pack as fins57} from './road11e.js?v=3';
import {pack as river56} from './road10m.js?v=3';
import {pack as estate57} from './road07j.js?v=1';
import {pack as estate55} from './road09c.js?v=2';
import {pack as bel55} from './road02i.js?v=1';
import {tower10} from './road10b.js?v=2';
import {alike,recoat} from './road100-fine.js?v=1';
import {donorPack,inside} from './road100-donor.js?v=1';

const mix=(a,b,t)=>a+(b-a)*t;
const turbine={count:12,width:.031,lip:.027,twist:0,dish:.014,polished:true,bright:true,hub:true,taper:[1.2,.96,1.08,1.25],tone:'#c9cdcf',cap:'#d6d9da'};
const seats=(a,b=a)=>({trimming:[a,b,true]});
const mirrors=inside([.79,2,1.02,1.30,1.60,1.80]);
// (the dark recess of the licence plate)
const recess=inside([0,.18,.42,.52,4.85,5.2]),recess55=inside([0,.19,.73,.87,4.5,4.9]);
const plated=(kit,c)=>alike(c.slice(3),kit.CHROME);

// ---- the parts that several castings share ----
// A plated blower through the bonnet: a low box with two mouths ahead, ribbed on top.
const blower=(d,w=.150,rise=.105)=>(ctx,{CHROME,METAL,lin,C})=>{
 const {g,hero,close,hi,far,bonnet,dz}=ctx,steel=lin('#dededb'),y=bonnet(d,0)[1],satin=C(.42,.1,.35);
 g.loft([[d-.200,.86,.30],[d-.190,.96,.96],[d-.150,1,1],[d+.150,1,1],[d+.185,.90,.80],[d+.200,.80,.30]].map(([v,k,t])=>({x:0,z:dz(v),w:w*2*k,top:y+rise*t,bot:y-.05-.17*(t===1),e:5})),{seg:far?8:hero?28:close?20:12,sub:1,c:steel,m:CHROME});
 if(!hi)return;
 for(const s of [-1,1])g.box(s*w*.46,y+rise*.56,dz(d-.196),w*.72,rise*.52,.014,[.010,.011,.013],satin);
 if(close)for(let j=0;j<7;j++)g.box(0,y+rise+.001,dz(d-.115+j*.040),w*1.80,.009,.012,steel,METAL);
};
// A post in the body's colour that parts the long side window in two, with a fine bright edge either side.
const post=(d0,d1,lean,foot,edges=true)=>(ctx,{range,grid,CHROME,steel})=>{
 const {g,paint,PAINT,pane,rail,twin,line,far,hi,close}=ctx,N=close?8:hi?5:3;
 const P=(d,y,l)=>{const q=pane(d,Math.min(y,rail(d)[1]-.004));return [q[0]+l,q[1],q[2]];},T=d=>rail(d)[1]-.040;
 twin(()=>{grid(g,range(N,t=>[0,.02,.35,.65,.98,1].map((u,j)=>{const d=mix(d0,d1,u)-lean*t;return P(d,mix(foot-.03,T(d),t),j%5?.016:.004);})),paint,PAINT,false);
  if(!far&&edges)for(const d of [d0,d1])line(P,range(N,t=>[d-lean*t,mix(foot,T(d-lean),t)]),.0075,steel,CHROME,.016);});
};
const strip=(rows,w=.0115,l=.008)=>(ctx,{CHROME,steel})=>ctx.twin(()=>{for(const q of rows)ctx.line(ctx.side,ctx.close?q:q.filter((_,i)=>i%2===0||i===q.length-1),ctx.hi?w:w*1.4,steel,CHROME,l);});

// ---- 1949: no leaf on the flank; two windows a side, three bright teeth ahead of the covered wheel, a pipe along the sill ----
const plainMerc=(p,c,kit)=>plated(kit,c)&&(p.every(([x,y,d])=>x>.80&&y>.262&&y<.72&&d>1.14&&d<3.61)||inside([.90,2,1.0,1.2,1.5,1.8])(p));
const custom49=(ctx,kit)=>{
 post(2.800,3.030,.045,1.000)(ctx,kit);
 const {CHROME,steel}=kit,{hi,close,far,blob,side,twin,dz,g}=ctx;
 twin(()=>{const x=side(2.4,.24,0)[0];g.tube([[x-.10,.225,dz(1.34)],[x-.02,.205,dz(1.44)],[x-.01,.200,dz(1.60)],[x-.01,.200,dz(3.10)],[x,.206,dz(3.30)],[x+.035,.212,dz(3.44)]],.026,.026,{sides:close?12:hi?6:4,c:steel,m:CHROME});
  if(hi)for(const [d,y] of [[3.300,.545],[3.360,.465],[3.420,.385]])blob((u,v,l)=>side(u+(v-y)*.5,v,l),[[d-.045,y-.008,y+.008],[d-.030,y-.018,y+.018],[d+.030,y-.018,y+.018],[d+.045,y-.008,y+.008]],steel,CHROME,.022,{n:close?8:4,across:3,r0:.010,r1:.010});});
};

const white56=[.887,.879,.855],plain=(ctx)=>recoat(ctx,0,([x,y,d],c)=>d>4.55&&alike(c,white56),ctx.paint,ctx.PAINT);
const redRing=(p,c)=>alike(c.slice(0,3),[.72,.016,.020]),paleRing=(p,c)=>alike(c.slice(0,3),[.80,.79,.75]);
// the plated arrow of 1956 on the bonnet's nose
const arrow=(ctx,{CHROME,steel})=>ctx.hi&&ctx.twin(()=>ctx.line(ctx.bonnet,[[.120,0],[.170,.080],[.250,.190],[.262,.200]],.0150,steel,CHROME,.012));

// ---- 1957 sedan: a level bright line from the middle of the door, a slash behind the door, plated tips on the fins ----
const spear57=(ctx,kit)=>{
 const {CHROME,steel}=kit,{hi,close,twin,line,side}=ctx;
 twin(()=>{line(side,[[2.480,.806],[2.70,.806],[3.30,.804],[4.00,.799],[4.92,.791]],hi?.0135:.018,steel,CHROME,.010);
  line(side,[[2.742,.812],[2.775,.880],[2.820,.980],[2.862,1.046]],hi?.0125:.017,steel,CHROME,.010);
  line(side,(close?[4.52,4.60,4.68,4.76,4.84,4.90]:[4.52,4.70,4.90]).map((d,i,a)=>[d,1.062+.026*i/(a.length-1)]),hi?.0170:.020,steel,CHROME,.010);});
};
const nose57=(p,c,kit)=>alike(c.slice(0,3),white56)&&p.every(q=>q[2]<.30&&q[1]<.95);

// ---- the estate of 1957: bright edges round the wedge in the flank ----
const wedge=strip([[[2.76,.800],[3.10,.794],[3.50,.774],[3.90,.742],[4.30,.698],[4.62,.640],[4.88,.588]],[[2.76,.806],[2.82,.862],[2.95,.900],[3.20,.922],[3.60,.934],[4.10,.946],[4.55,.965],[4.88,.978]],[[.100,.830],[.60,.827],[1.20,.822],[2.00,.812],[2.76,.802]]],.0095);

// (the ribs across its roof lie so low that they take the roof's colour all round; no gold bars on the front wing)
const bars=inside([.70,2,.80,1.02,.10,.42]);
const ribs=({g,G},from)=>{for(let k=from;k<g.n;k++){const o=k*17;if(g.v[o+1]>1.43&&Math.abs(g.v[o])<.70&&g.v[o+2]-G.z0>2.60&&g.v[o+2]-G.z0<3.90&&g.v[o+10]<.3)g.v.splice(o+3,3,0,1,0);}};

// ---- 1955: level on its wheels, no pipes under the doors ----
const pipes=(p,c,kit)=>plated(kit,c)&&p.every(([x,y,d])=>x>.76&&y<.44&&d>1.20&&d<3.36);
const cowl=(ctx,{C,range,grid})=>{ // a scoop in the car's own colour, open ahead
 const {g,paint,PAINT,hero,close,hi,far,bonnet,dz}=ctx,at=d=>bonnet(d,0)[1];
 g.loft([[.430,.80,.030],[.440,.96,.074],[.520,1,.086],[.760,.98,.078],[.960,.86,.040],[1.080,.60,.004]].map(([d,k,h])=>({x:0,z:dz(d),w:.330*k,top:at(d)+h,bot:at(d)-.03,e:3.4})),{seg:far?8:hero?28:close?20:12,sub:close?2:1,c:paint,m:PAINT});
 if(hi)g.box(0,at(.43)+.036,dz(.428),.250,.044,.010,[.010,.011,.013],C(.42,.1,.35));
};

const MILL={hole:[.700,1.060],half:.150,K:.70,up:.790,mid:.875,well:false};
export const pack=donorPack([
 {pack:merc,car:'merc51',shape:seats('#efe6cf','#d8c9a4'),cars:{
  '100-17632-merc51':{shape:seats('#f1ead4','#2a6d50')},'hundred-j2816':{}}},
 {pack:merc,car:'merc51',drop:plainMerc,after:custom49,cars:{
  '100-mercury-14641':{shape:seats('#e8ded1','#3a2c58')},'100-17632-merc49':{shape:seats('#eee1c9','#b42b2a')},'100-57347':{shape:seats('#202125','#2d2e30')},
  '100-27009-merc':{shape:seats('#f2ead8','#e2d9c2')},'hundred-j0409':{shape:seats('#f5e5cb','#e7d0ae')}}},
 {pack:box49,car:'shoebox',shape:seats('#eae6da','#c7c5be'),wheel:{wall:undefined,lip:.034,dish:.040},after:(ctx,kit)=>{if(ctx.hero)tower10(kit)(ctx,MILL);},cars:{'100-56568-black':{},'100-56568-mint':{}}},
 {pack:fins57,car:'chevy57',shape:{arches:[[.418,.012,0,1],[.424,.012,0,1]]},wheel:turbine,drop:(p,c,kit)=>mirrors(p)||recess(p)||nose57(p,c,kit),after:spear57,cars:{
  'hundred-54521':{open:true,shape:seats('#b8a541','#2c2926')},'100-54651-chevy150':{open:true,shape:seats('#e8e6dc','#329eb2')}}},
 {pack:river56,car:'chevy56',shape:{lid:{start:.698,end:1.102,half:()=>.156,open:.62}},wheel:turbine,drop:(p,c)=>mirrors(p)||recess(p)||redRing(p,c),after:(ctx,kit)=>{plain(ctx);arrow(ctx,kit);post(2.860,2.930,.010,1.066,false)(ctx,kit);if(!ctx.hero)blower(.900)(ctx,kit);},bay:(ctx,kit)=>blower(.900)(ctx,kit),cars:{
  '100-29705':{open:true,shape:seats('#e7e5e0','#8fc9d2')},'100-54531':{open:true,shape:seats('#202020')},'100-57350':{open:true,shape:seats('#d3b98c','#c2a87d')},
  '100-22330-chevy210':{open:true,shape:seats('#28292b','#dedede')},'100-29785-chevy210':{open:true,shape:seats('#b9242c')},'100-m3696-210':{open:true,shape:seats('#94303b','#762431')}}},
 {pack:estate57,car:'nomad57',drop:(p,c)=>mirrors(p)||recess(p)||bars(p)&&alike(c.slice(0,3),[.86,.66,.26]),after:(ctx,kit,tools,first)=>{ribs(ctx,first);wedge(ctx,kit);},cars:{
  '100-24553-nomad':{open:true,shape:seats('#e6e4dc','#5fb4c4')},'100-57346':{open:true,shape:seats('#f0ece1','#c9c5ba'),wheel:{wall:[.010,.085]},drop:paleRing},
  '100-29785-nomad':{open:true,shape:seats('#e6d3ae','#c22a2e'),drop:paleRing},'100-54653-nomad':{open:true,shape:seats('#f0ede3','#ded5bc'),drop:paleRing},'100-m3696-nomad':{open:true,shape:seats('#f0ece1','#8dbbd0')}}},
 {pack:estate55,car:'nomad',shape:{...seats('#f1eee4','#dfdcd5'),cabin:{paint:'#f3f0e5',roofHole:[.067,.260,.62]}},drop:(p,c,kit)=>alike(c.slice(0,3),[.030,.027,.022])&&p.every(q=>q[1]>1.40)||c[3]===kit.CHROME[0]&&p.some(q=>q[1]>1.436&&q[0]>.55&&(q[2]>2.55&&q[2]<2.76||q[2]>3.35&&q[2]<3.56))&&p.every(q=>q[0]>.5)||alike(c.slice(0,3),[.84,.83,.79])||p.every(q=>q[1]>1.40)&&alike(c.slice(0,3),[.010,.011,.013])||inside([.79,2,1.03,1.30,1.60,1.86])(p),cars:{'100-56591-aqua':{},'100-56591-red':{}}},
 {pack:bel55,car:'chevy55',shape:{arches:[[.418,.018,0,1],[.428,.018,0,1]]},wheel:turbine,drop:(p,c,kit)=>pipes(p,c,kit)||recess55(p)||inside([.79,2,1.08,1.40,1.60,1.80])(p),cars:{
  '100-19025-belair':{open:true,shape:seats('#1c1d1f','#272829'),after:(ctx,kit)=>{if(!ctx.hero)cowl(ctx,kit);},bay:(ctx,kit,{moving})=>moving(ctx,[7,0,1.130,1.400],()=>cowl(ctx,kit))},'100-22052':{open:true,shape:seats('#f4eee6','#d8d4ca')},'100-29785-belair':{open:true,shape:seats('#e9e0ce','#9ac8bd')}}},
]);
