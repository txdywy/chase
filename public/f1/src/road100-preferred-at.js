import {pack as NB} from './road100-99-b.js?v=1';import {pack as ND} from './road100-99-d.js?v=1';import {pack as ME} from './road100-mid-e.js?v=1';import {pack as NF} from './road100-99-f.js?v=1';import {pack as EB} from './road100-early-b.js?v=1';
const k=['100-29783-el-camino','100-29785-belair','100-29785-chevy210','100-29785-nomad','100-54655-design-center'],d=['100-21694-el59','100-22052','100-54531','100-24553-nomad','100-mongoose-16452'],p=[NB,ND,ME,NF,EB];
const paint=['#a39047','#72b8b7','#1a1a1c','#c72b2c','#2368c9'],roof=['#a39047','#eee6d2','#1a1a1c','#e9dfca','#2368c9'],trim=[['#252627','#1d201e',true],['#e9e0ce','#9ac8bd',true],['#b9242c','#b9242c',true],['#e6d3ae','#c22a2e',true],['#232426','#232426',true]];
export const shapes=Object.fromEntries(k.map((key,i)=>{const s=p[i].shapes[d[i]];return [key,{...s,trimming:trim[i],cabin:{...s.cabin,paint:roof[i],cap:roof[i],own:true},...(s.lid?{lid:{...s.lid,c:paint[i]}}:{})}];}));
const chrom={count:5,width:.029,lip:.022,twist:0,dish:.021,polished:true,bright:true,cap:'#dadad6',tone:'#dadad6',hub:true};
export const wheels=Object.fromEntries(k.map((key,i)=>[key,i===4?{...EB.wheels[d[i]]}:i===3?{...NF.wheels[d[i]],wall:undefined}:i===1?{...chrom,count:12,width:.010,holes:[.078,.014,1]}:{...chrom}]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){return Object.fromEntries(k.map((key,i)=>[key,alias(p[i].features(kit,i===4?{physicalDesignCenter:true}:{} )[d[i]],d[i])]));}
export function openers(kit,more){return Object.fromEntries(k.map((key,i)=>[key,alias(p[i].openers(kit,more)[d[i]],d[i])]));}
export const pack={shapes,wheels,features,openers};
