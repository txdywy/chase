import {pack as N} from './road100-99-f.js?v=1';
const keys=['100-29697-nomad-black','100-29697-nomad-aqua'],d='100-24553-custom',s=N.shapes[d];
export const shapes={[keys[0]]:{...s,trimming:['#242426','#35353a',true]},[keys[1]]:{...s,trimming:['#eeede4','#d7d6cf',true]}};
export const wheels=Object.fromEntries(keys.map(k=>[k,{...N.wheels[d],tone:'#d6d6d3',cap:'#d7d7d3',bright:true,polished:true}]));
const alias=(f,k)=>(c,...a)=>{const old=c.key;c.key=k;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){const F=N.features(kit)[d],{lin,C,grid,range}=kit,yellow=lin('#f1c32c'),mat=C(.5,.07,.28);
 const black=c=>{grid(c.g,range(c.hi?24:10,t=>{const x=-.83+1.66*t;return [c.front(x,.33,.004),c.front(x,.83,.005)];}),yellow,mat,true);alias(F,d)(c);};return {[keys[0]]:black,[keys[1]]:alias(F,d)};}
export function openers(){return {};}
export const pack={shapes,wheels,features,openers};
