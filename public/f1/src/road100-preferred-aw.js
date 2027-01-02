import {pack as MD} from './road100-fine-9.js?v=3';import {pack as MC} from './road100-mid-c.js?v=2';
const k=['100-29215-lakes','100-29215-belly'],d=['100-57338','hundred-54520'],p=[MD,MC];
export const shapes={[k[0]]:{...MD.shapes[d[0]],cabin:{...MD.shapes[d[0]].cabin,paint:'#f4f3ea',cap:'#f4f3ea',own:true},trimming:['#202123','#252526',true]},[k[1]]:{...MC.shapes[d[1]]}};
const disk={...MC.wheels[d[1]],tone:'#deded7',cap:'#deded7',bright:true,polished:true};const chromeCap={...MD.wheels[d[0]],tone:'#c9cbcd',cap:'#e4e4df',capRadius:.105,bright:true,polished:true,unpolished:false,ribs:[.47,.79],holes:undefined};export const wheels={[k[0]]:{...chromeCap,front:{...chromeCap,dish:.014}},[k[1]]:{...disk,front:{...disk.front,tone:'#deded7',cap:'#deded7',bright:true,polished:true}}};
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){const {C,lin,grid,range}=kit,black=lin('#202123');const a=MD.features(kit)[d[0]],b=MC.features(kit,{physicalBelly28:true})[d[1]];return {[k[0]]:c=>{alias(a,d[0])(c);void black;void C;void grid;void range;},[k[1]]:alias(b,d[1])};}
export function openers(){return {};}
export const pack={shapes,wheels,features,openers};
