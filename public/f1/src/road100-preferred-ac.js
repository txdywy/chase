import {pack as LG} from './road100-late-g.js?v=2';
import {pack as ED} from './road100-early-d.js?v=1';
const keys=['100-20973-belair','100-20973-monte','100-20973-riviera','100-26778-monte-purple','100-26778-monte-yellow'];
const donor=['100-54550','100-24053','100-54553','100-24053','100-24053'];
const packs=[LG,ED,LG,ED,ED];
export const shapes=Object.fromEntries(keys.map((k,i)=>{const d=packs[i].shapes[donor[i]],m=i===0?['#eee9df','#d8d6cd']:i===1?['#dfdfd4','#8eaa92']:i===2?['#e9d9d0','#ba7d88']:i===3?['#b59668','#9d815f']:['#486e36','#395928'];return[k,{...d,cabin:{...d.cabin,...(i===0?{paint:'#c5c6c5'}:i===1?{paint:'#a9542d'}:{})},trimming:[...m,true]}];}));
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,{...packs[i].wheels[donor[i]],...(i===0?{}:{tone:'#bfa15e',cap:'#d5b96a',bright:true,polished:true})}]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){const a=LG.features(kit),b=ED.features(kit);return Object.fromEntries(keys.map((k,i)=>[k,alias((packs[i]===LG?a:b)[donor[i]],donor[i])]));}
export function openers(kit,more){const a=LG.openers(kit,more);return Object.fromEntries(keys.map(k=>[k,alias(a['100-54550'],'100-54550')]));}
export const pack={shapes,wheels,features,openers};
