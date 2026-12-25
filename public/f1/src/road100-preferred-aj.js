import {pack as W} from './road100-mid-c.js?v=1';
import {pack as M} from './road100-early-d.js?v=1';
const keys=['100-29687-woody-red','100-29687-woody-blue','100-29695-boss429','100-29696-boss302'],d=['hundred-54525','hundred-54525','100-24887','100-24887'];
const p=[W,W,M,M];
export const shapes=Object.fromEntries(keys.map((k,i)=>{const q=p[i].shapes[d[i]];let s={...q,trimming:i<2?['#c9af82','#a88c61',true]:i===2?['#eeeae0','#d6d6cd',true]:['#232528','#1c1e20',true]};if(i<2){const lift=d=>d<1.7?.072*Math.sin(Math.PI*(d+.2)/1.9):0;s.body=q.body.map(([d,y,h,w])=>[d,y+lift(d),h+lift(d),w]);s.roof=q.roof.map(([d,y])=>[d,y-.040*Math.max(0,(y-1.25)/.78)]);s.cabin={...q.cabin,round:.048,cap:'#171719'};}return[k,s];}));
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,{...p[i].wheels[d[i]],tone:'#d7d7d4',cap:'#d8d8d5',bright:true,polished:true}]));
function alias(f,key){return(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};}
export function features(kit){const w=W.features(kit,{physical29687:true}),m=M.features(kit,{physicalBossFace:true});return Object.fromEntries(keys.map((k,i)=>[k,alias((i<2?w:m)[d[i]],d[i])]));}
export function openers(kit,more){const w=W.openers(kit,more,{physical29687:true}),m=M.openers(kit,more);return Object.fromEntries(keys.map((k,i)=>[k,alias((i<2?w:m)[d[i]],d[i])]));}
export const pack={shapes,wheels,features,openers};
