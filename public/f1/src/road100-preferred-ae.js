import {pack as L} from './road100-late-d.js?v=1';
import {pack as J} from './road100-preferred-j.js?v=1';
import {pack as D} from './road100-99-d.js?v=1';
import {pack as F} from './road100-99-f.js?v=1';
const k=['100-22330-hiboy','100-22330-ford40','100-22330-chevy210','100-22330-wedge'], donor=['100-m3685','100-56571-magenta','100-29705','100-26266-wedge'], a=[L,J,D,F];
const wh={count:5,width:.028,lip:.022,twist:0,dish:.026,polished:true,bright:true,cap:'#d5d6d0',tone:'#cccac5',hub:true};
export const shapes=Object.fromEntries(k.map((key,i)=>{
 const s=a[i].shapes[donor[i]];
 if(i===0)return[key,{...s,trimming:['#d6973c','#7f1525']}];
 if(i===1)return[key,{...s,cabin:{...s.cabin,paint:'#ece9d9',cap:'#ece9d9',quarter:2.90},trimming:['#a87639','#88582a',true]}];
 if(i===2)return[key,{...s,roof:[[1.58,.96],[1.73,1.13],[1.94,1.40],[2.09,1.48],[2.27,1.49],[2.78,1.49],[3.07,1.48],[3.30,1.42],[3.51,1.18],[3.73,.98]],cabin:{...s.cabin,header:.095,round:.035},trimming:['#28292b','#dedede',true]}];
 return[key,{...s,trimming:['#242628','#212427',true]}];
}));
export const wheels=Object.fromEntries(k.map((key,i)=>[key,i===0?{...wh,count:5,width:.013,holes:[.075,.025,1],front:{...wh,width:.013,holes:[.075,.025,1]}}:i===1?{...wh,count:8,holes:[.080,.020,1],width:.018}:wh]));
const alias=(f,key)=>(c,p)=>{const old=c.key;c.key=key;try{return f(c,p)}finally{c.key=old;}};
export function features(kit){const p=[L.features(kit,{reggieHiBoy:true}),J.features(kit),D.features(kit),F.features(kit)];return Object.fromEntries(k.map((key,i)=>[key,alias(p[i][donor[i]],donor[i])]));}
export function openers(kit,more){const p=a.map(x=>x.openers(kit,more)),{lid,tools}=more,{CHROME,METAL,C,lin,pair}=kit,steel=lin('#c9c9c9'),black=lin('#202124'),red=lin('#8e332b');
 const ford=(c,parts)=>{lid(c,parts,{outline:[[0,.10],[.53,.15],[.62,1.30],[.53,1.56],[0,1.61]],hinge:[7,0,.91,1.59],floor:.30,narrow:.48,depth:.08});const {box,rod}=tools(c);const h=Math.min(...[.39,.58,.81,1.05,1.23].flatMap(d=>[0,.15,.27].map(x=>c.bonnet(d,x)[1])))-.09;box(0,h-.23,.85,.37,.24,.56,red,METAL);pair(c.g,()=>{box(.19,h-.11,.85,.16,.11,.46,steel,CHROME);for(let j=0;j<4;j++)rod([[.15+j*.021,h-.053,.66],[.15+j*.021,h-.053,1.05]],.006,steel,CHROME,6);});box(0,h-.075,.85,.26,.08,.25,steel,CHROME);const y=Math.min(...[.18,.24,.30].flatMap(d=>[0,.14,.26].map(x=>c.bonnet(d,x)[1])))-.055;box(0,y-.09,.26,.49,.18,.065,black,C(.6));};
 return Object.fromEntries(k.slice(1).map((key,j)=>[key,j===0?ford:alias(p[j+1][donor[j+1]],donor[j+1])]));}
export const pack={shapes,wheels,features,openers};
