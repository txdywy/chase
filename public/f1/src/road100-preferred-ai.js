import {pack as A} from './road100-99-a.js?v=1';
import {pack as M} from './road100-mid-e.js?v=1';
const keys=['100-29362-gt500','100-29362-gt350'],donor=['100-54537','100-19902-gt350'],packs=[M,A];
export const shapes=Object.fromEntries(keys.map((k,i)=>[k,{...packs[i].shapes[donor[i]],trimming:['#202125','#2d2e30',true]}]));
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,{...packs[i].wheels[donor[i]],tone:'#d9d9d7',cap:'#d7d7d4',bright:true,polished:true}]));
const alias=(f,key)=>(c,...a)=>{const k=c.key;c.key=key;try{return f(c,...a);}finally{c.key=k;}};
export function features(kit){const f=packs.map(p=>p.features(kit,{physical29362:true}));return Object.fromEntries(keys.map((k,i)=>[k,alias(f[i][donor[i]],donor[i])]));}
export function openers(kit,more){const f=packs.map(p=>p.openers(kit,more));return Object.fromEntries(keys.map((k,i)=>[k,alias(f[i][donor[i]],donor[i])]));}
export const pack={shapes,wheels,features,openers};
