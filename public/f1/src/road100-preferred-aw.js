import {pack as MD} from './road100-mid-d.js?v=1';import {pack as MC} from './road100-mid-c.js?v=1';
const k=['100-29215-lakes','100-29215-belly'],d=['100-54523','hundred-54520'],p=[MD,MC];
export const shapes={[k[0]]:{...MD.shapes[d[0]],cabin:{...MD.shapes[d[0]].cabin,paint:'#f4f3ea',cap:'#f4f3ea',own:true},trimming:['#202123','#252526',true]},[k[1]]:{...MC.shapes[d[1]]}};
const disk={...MC.wheels[d[1]],tone:'#deded7',cap:'#deded7',bright:true,polished:true};export const wheels={[k[0]]:{...MD.wheels[d[0]],tone:'#dfdfda',cap:'#e2e2dd',bright:true,polished:true,unpolished:false,front:{...MD.wheels[d[0]].front,tone:'#dfdfda',cap:'#e2e2dd',bright:true,polished:true,unpolished:false}},[k[1]]:{...disk,front:{...disk.front,tone:'#deded7',cap:'#deded7',bright:true,polished:true}}};
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){const {C,lin,grid,range}=kit,black=lin('#202123');const a=MD.features(kit)[d[0]],b=MC.features(kit,{physicalBelly28:true})[d[1]];return {[k[0]]:c=>{alias(a,d[0])(c);if(c.screen)c.twin(()=>grid(c.g,range(c.hero?16:c.hi?8:4,t=>range(c.hero?9:c.hi?5:3,u=>{const p=c.screen(1,.20+.61*t,.64*u);p[1]+=.005;return p;})),black,C(.6,.04,.20),true));},[k[1]]:alias(b,d[1])};}
export function openers(){return {};}
export const pack={shapes,wheels,features,openers};
