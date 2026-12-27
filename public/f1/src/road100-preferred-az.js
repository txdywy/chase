import {pack as ND} from './road100-99-d.js?v=1';
const k='100-29213-f100',d='100-26788',s=ND.shapes[d];
export const shapes={[k]:{...s,cabin:{...s.cabin,paint:'#19191b',cap:'#19191b',own:true},trimming:['#d3a91d','#e0ba24',true],lid:{...s.lid,c:'#18191a',m:[.55,.03,.3]}}};
export const wheels={[k]:{...ND.wheels[d],cap:'#d6d6d4',tone:'#d7d7d4',polished:true,bright:true}};
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){return {[k]:alias(ND.features(kit)[d],d)};}
export function openers(kit,more){return {[k]:alias(ND.openers(kit,more)[d],d)};}
export const pack={shapes,wheels,features,openers};
