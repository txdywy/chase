import {pack as MD} from './road100-mid-d.js?v=1';import {pack as W} from './road100-preferred-w.js?v=1';import {pack as MB} from './road100-mid-b.js?v=1';import {pack as MA} from './road100-mid-a.js?v=1';
const k=['100-29778-gsx','100-29778-chevelle','100-29778-charger','100-29778-torino'],d=['100-54529','100-57339','hundred-54524','hundred-54516'],p=[MD,W,MB,MA];
const trims=[['#242426','#202123',true],['#f2ede3','#dcd5ca',true],['#252528','#161719',true],['#f0ebdf','#d6d0c0',true]];
export const shapes=Object.fromEntries(k.map((key,i)=>[key,{...p[i].shapes[d[i]],trimming:trims[i],...(i===2?{lid:{...p[i].shapes[d[i]].lid,c:'#1d1d1e'}}:{})}]));
const wheels5={count:5,width:.034,lip:.024,twist:0,dish:.018,polished:true,bright:true,cap:'#deded8',tone:'#d0d1cf',hub:true};
export const wheels=Object.fromEntries(k.map(key=>[key,wheels5]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){return Object.fromEntries(k.map((key,i)=>[key,alias(p[i].features(kit,i===0?{physicalGSXSpoiler:true}:{} )[d[i]],d[i])]));}
export function openers(kit,more){const {C,CHROME,METAL,lin,pair}=kit,{lid,tools}=more,steel=lin('#d8d8d4'),blue=lin('#2c5a98'),black=lin('#202123'),mat=C(.47,.07,.38);
 const chev=(c,parts)=>{
  lid(c,parts,{outline:[[0,.13],[.42,.15],[.68,.31],[.73,.60],[.72,1.50],[.64,1.66],[0,1.68]],hinge:[7,0,.88,1.67],floor:.37,narrow:.57,depth:.048});
  const {box,rod,drum}=tools(c);const y=Math.min(...[.55,.72,.98,1.21,1.39].flatMap(d=>[0,.14,.28,.38].map(x=>c.bonnet(d,x)[1])))-.074;
  box(0,y-.23,.98,.46,.30,.72,blue,METAL);pair(c.g,()=>{box(.23,y-.12,.98,.22,.11,.57,steel,CHROME);for(let j=0;j<4;j++)rod([[.27,y-.085,.72+j*.16],[.41,y-.20,.78+j*.16],[.43,y-.32,.82+j*.16]],.019,steel,CHROME,8);});drum([0,y-.035,.98],'y',[[.14,-.024],[.16,0],[.001,.024]],steel,CHROME,20);box(0,.44,.22,.68,.23,.08,black,mat);
 };
 return Object.fromEntries(k.map((key,i)=>[key,i===1?chev:alias(p[i].openers(kit,more)[d[i]],d[i])]));
}
export const pack={shapes,wheels,features,openers};
