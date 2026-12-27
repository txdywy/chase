import {pack as ND} from './road100-fine-6.js?v=3';
const k='100-29213-f100',d='100-26788',s=ND.shapes[d];
export const shapes={[k]:{...s,cabin:{...s.cabin,paint:'#19191b',cap:'#19191b',own:true},trimming:['#d3a91d','#e0ba24',true],lid:{...s.lid,c:'#18191a',m:[.55,.03,.3]}}};
export const wheels={[k]:{...ND.wheels[d],cap:'#d6d6d4',tone:'#d7d7d4',polished:true,bright:true}};
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){const f=alias(ND.features(kit)[d],d),ink=kit.lin('#19191b');return {[k]:c=>{f(c);const {g,G,paint}=c;for(let i=0;i<g.v.length;i+=17){const z=g.v[i+2]-G.z0,y=g.v[i+1];if(z<1.39||z>2.52||y<1.07||Math.max(...paint.map((n,j)=>Math.abs(n-g.v[i+6+j])))>1e-5)continue;for(let j=0;j<3;j++)g.v[i+6+j]=ink[j];}}};}
export function openers(kit,more){return {[k]:alias(ND.openers(kit,more)[d],d)};}
export const pack={shapes,wheels,features,openers};
