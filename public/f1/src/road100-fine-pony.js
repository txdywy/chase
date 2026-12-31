// Three pony cars of the 100% series, redrawn: the white Pontiac of 1970 on the shell of roadpony70.js, the lime Dodge of 1970 and the black
// fastback of 1967 on the bodies that the garage has for the same cars, each in the trim of the casting. From photographs; no scans, no marks.
import {pack as fine2} from './road100-fine-2.js?v=3';
import {donor as dodge70} from './road14l.js?v=4';
import {shape70T,partsT,bayT,shaker,LIDT} from './roadpony70.js?v=1';
import {plateWing} from './roadpony69.js?v=1';
import {lin} from './mesh.js?v=5';
import {alike} from './road100-fine.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {seats,eight,hump,iron,onLid,INK} from './road100-trim.js?v=1';
const dark=seats('#1c1d1f','#2b2c2f'),minilite={...eight,width:.022,taper:[1.1,.92,.95,1.25],tone:'#d3d0c4',cap:'#d8d6cb',lip:.030,dish:.028};
const bird={shapes:{bird:shape70T},wheels:{},features:kit=>({bird:ctx=>partsT({year:70,mirror:false})(ctx,kit)}),openers:(kit,api)=>({bird:bayT(kit,api)})};
const blue=onLid((ctx,kit)=>shaker(ctx,kit,lin('#2b86d0'),ctx.PAINT),[7,0,.880,LIDT]);
const within=(x0,x1,y0,y1,d0,d1)=>p=>p.every(([x,y,d])=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&d>=d0&&d<=d1);
const whiteLine=(p,c)=>c[3]>0&&c[0]>.5&&c[1]>.5&&p.every(([x,y,d])=>x>.60&&y<.72)&&alike(c.slice(0,3),[.80,.80,.78]);
const block=onLid(hump(.560,1.420,.250,.112,{c:INK,m:[.30,.1,.55],k:1.02}),[7,0,.880,1.560]);
// (a deep lip in the car's colour that juts out under the bumper)
const chin=(ctx,{range,grid,C})=>{const {g,prow,paint,PAINT,twin,hi,close}=ctx;if(!hi)return;const at=(t,k)=>{const x=.82*t,p=prow(x,.352,0);return [x,.352-.110*k+.022*t*t,p[2]+.012-.078*k];};twin(()=>{grid(g,range(close?14:7,t=>[0,.5,1].map(k=>at(t,k))),paint,PAINT,true);grid(g,range(close?14:7,t=>[at(t,1),[at(t,1)[0],at(t,1)[1]-.014,at(t,1)[2]+.012],[at(t,0)[0],at(t,0)[1]-.030,at(t,0)[2]+.050]]),paint,PAINT,true);for(const x of [.30,.62]){const p=k=>at(x/.82,k);grid(g,[-.05,.05].map(o=>[.40,.68].map(k=>{const q=p(k);return [q[0]+o,q[1]+.003,q[2]-.003];})),INK,C(.42,.1,.35),true);}});};
export const pack=donorPack([
 {pack:bird,car:'bird',cars:{'100-53969-firebird':{open:true,shape:dark,wheel:minilite,after:blue.after,bay:blue.bay}}},
 {pack:dodge70,car:'challenger70',cars:{'100-53969-challenger':{open:true,shape:{...dark,cabin:{paint:'#17181a',matt:false},bonnet(d,x,{yc,yh,f}){const lie=1-Math.min(1,Math.max(0,(d-1.51)/.09));return yc+(yh-yc)*f*f+lie*.014*(x<.30?1:Math.max(0,1-(x-.30)/.05))*Math.min(1,d/.4);}},wheel:minilite,
  drop:(p,c,kit)=>whiteLine(p,c)||within(.05,.30,.80,2,.74,1.10)(p)||c[3]===kit.CHROME[0]&&within(.80,2,0,.32,3.24,3.45)(p),
  after:(ctx,kit)=>{block.after(ctx,kit);chin(ctx,kit);plateWing(ctx,kit,{L:4.84,x1:.800,top:1.040,c:ctx.paint,m:ctx.PAINT,drop:.050,d0:.360,d1:-.010,lean:.060,thick:.032});},bay:block.bay}}},
 {pack:fine2,car:'100-29362-gt500',cars:{'100-56291-gt500':{open:true,shape:dark}}},
]);
