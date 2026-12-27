import {pack as AO} from './road100-preferred-ao.js?v=1';import {pack as LC} from './road100-late-c.js?v=1';
const k=['100-53969-firebird','100-53969-challenger'],d=['100-29691-firebird','hundred-m1683'],p=[AO,LC];
const roof=['#f4f4ef','#191a1b'],body=['#f4f4ef','#bddb24'];
export const shapes=Object.fromEntries(k.map((key,i)=>{const s=p[i].shapes[d[i]];return [key,{...s,trimming:['#202123','#262729',true],cabin:i===0?{...s.cabin,paint:undefined,cap:undefined,own:false}:{...s.cabin,paint:roof[i],cap:roof[i],own:true},...(s.lid?{lid:{...s.lid,c:body[i]}}:{})}];}));
const common={count:8,width:.017,lip:.022,twist:.012,dish:.024,polished:true,bright:true,cap:'#dadad5',tone:'#d1d1ce',hub:true};
export const wheels={[k[0]]:{...common,count:6,width:.021},[k[1]]:{...LC.wheels[d[1]]}};
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){return {[k[0]]:alias(AO.features(kit,{physicalPonyBlue:true})[d[0]],d[0]),[k[1]]:alias(LC.features(kit)[d[1]],d[1])};}
export function openers(kit,more){return Object.fromEntries(k.map((key,i)=>[key,alias(p[i].openers(kit,more)[d[i]],d[i])]));}
export const pack={shapes,wheels,features,openers};
