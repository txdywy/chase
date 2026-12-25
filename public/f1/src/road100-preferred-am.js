import {pack as L} from './road100-late-d.js?v=1';import {pack as AE} from './road100-preferred-ae.js?v=1';import {pack as AG} from './road100-preferred-ag.js?v=1';import {pack as AC} from './road100-preferred-ac.js?v=1';import {pack as B} from './road100-early-b.js?v=1';
const keys=['100-29786-hiboy','100-29786-ford40-yellow','100-29786-belair','100-29786-eldorado'],d=['100-m3685','100-22330-ford40','100-26784-belair-brown','100-eldorado-16452'],packs=[L,AE,AG,B];
export const shapes=Object.fromEntries(keys.map((k,i)=>{const s=packs[i].shapes[d[i]];if(i===0)return[k,{...s,trimming:['#171719','#252529']}];if(i===1)return[k,{...s,cabin:{...s.cabin,paint:'#1d1e20',cap:'#1d1e20'},trimming:['#202124','#252629',true]}];if(i===2)return[k,{...s,cabin:{...s.cabin,paint:'#e5dfd7',cap:'#e5dfd7'},trimming:['#972c38','#842b32',true]}];return[k,{...s,trimming:['#696971','#39393b',true]}];}));
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,{...packs[i].wheels[d[i]],tone:'#d8d8d6',cap:'#d7d7d3',bright:true,polished:true}]));
const alias=(f,k)=>(c,...a)=>{const old=c.key;c.key=k;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){const {lin,C,grid}=kit,black=lin('#1a1a1e'),ivory=lin('#f1eedf'),yellow=lin('#f3d133'),mat=C(.52,.06,.27),l=L.features(kit,{physicalRockHiBoy:true}),ae=AE.features(kit),ac=AC.features(kit),b=B.features(kit);
 const hi=c=>{alias(l[d[0]],d[0])(c);const{g,dz}=c;for(let x=0;x<8;x++)for(let y=0;y<6;y++){const a=-.38+.095*x,h=.65+.067*y;grid(g,[[[a,h,dz(1.47)],[a+.095,h,dz(1.47)]],[[a,h+.067,dz(1.47)],[a+.095,h+.067,dz(1.47)]]],(x+y)%2?ivory:black,mat,true);}};
 const ford=c=>{const {range}=kit;grid(c.g,range(c.hi?24:8,t=>{const x=-.73+1.46*t;return [c.front(x,.31,.004),c.front(x,.78,.005)];}),yellow,mat,true);alias(ae[d[1]],d[1])(c);};
 return {[keys[0]]:hi,[keys[1]]:ford,[keys[2]]:alias(ac['100-20973-belair'],'100-20973-belair'),[keys[3]]:alias(b[d[3]],d[3])};}
export function openers(kit,more){const ae=AE.openers(kit,more),ag=AG.openers(kit,more);return {[keys[1]]:alias(ae[d[1]],d[1]),[keys[2]]:alias(ag[d[2]],d[2])};}
export const pack={shapes,wheels,features,openers};
