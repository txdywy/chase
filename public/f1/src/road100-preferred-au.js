import {pack as EF} from './road100-early-f.js?v=2';import {pack as EA} from './road100-early-a.js?v=1';import {pack as AF} from './road100-preferred-af.js?v=2';import {pack as AN} from './road100-preferred-an.js?v=1';import {pack as AI} from './road100-preferred-ai.js?v=3';
const k=['100-54662-merc51','100-54663-fury','100-54664-elcamino','100-54665-cad63','100-56291-gt500'],d=['100-17632-merc51','100-fury-16452','100-24791-el-blue','100-27835-cad63','100-29362-gt500'],p=[EF,EA,AF,AN,AI];
const trim=[['#18191a','#272729',true],['#e4c6bb','#b6272c',true],['#202123','#272829',true],['#eeeae3','#dedad5',true],['#202123','#2e2f31',true]],body=['#858782','#cb252c','#f5f3eb','#18191b','#17181b'];
export const shapes=Object.fromEntries(k.map((key,i)=>{const s=p[i].shapes[d[i]],roof=i===1?'#f7f3e9':body[i];return [key,{...s,...(i===3?{arches:[s.arches[0],[.265,-.11,0,1]]}:{}),trimming:trim[i],cabin:i===4?{...s.cabin,paint:undefined,cap:undefined,own:false}:{...s.cabin,paint:roof,cap:roof,own:true},...(s.lid?{lid:{...s.lid,c:body[i]}}:{})}];}));
const wh={count:6,width:.025,lip:.020,twist:0,dish:.022,polished:true,bright:true,cap:'#d9d9d6',tone:'#dadad4',hub:true};
export const wheels=Object.fromEntries(k.map((key,i)=>[key,i===0?{...EF.wheels[d[i]],wall:[.005,.090]}:i===2?{...AF.wheels[d[i]],count:5,width:.027}:i===3?{...AN.wheels[d[i]],count:5,width:.03,wall:[.006,.067]}:i===4?{...wh,count:5,width:.031,wall:undefined}:wh]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){return Object.fromEntries(k.map((key,i)=>[key,alias(p[i].features(kit,i===0?{physicalMerc51Gray:true}:i===1?{physicalFuryRed:true}:{} )[d[i]],d[i])]));}
export function openers(kit,more){return Object.fromEntries(k.slice(1).map((key,j)=>{let i=j+1;return[key,alias(p[i].openers(kit,more)[d[i]],d[i])];}));}
export const pack={shapes,wheels,features,openers};
