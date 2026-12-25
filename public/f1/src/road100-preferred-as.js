import {pack as L} from './road100-late-d.js?v=1';import {pack as EA} from './road100-early-a.js?v=1';
const k=['100-29783-hiboy','100-54652-vernluce','100-54654-hiboy-black'],d=['100-m3685','100-vern-luce-15798','100-m3685'],p=[L,EA,L],trims=[['#171719','#202123'],['#202123','#252527',true],['#f1eee6','#a42429']];
export const shapes=Object.fromEntries(k.map((key,i)=>{const s=p[i].shapes[d[i]];if(i===1)return [key,{...s,trimming:trims[i]}]; const f=d=>Math.exp(-(((d-1.75)/.47)**2)),r=d=>Math.exp(-(((d-3.05)/.60)**2));return [key,{...s,body:s.body.map(([d,y,h,w])=>[d,y+.025*r(d),h+.095*f(d)+.065*r(d),w+.045*r(d)+.035*f(d)]),cabin:{...s.cabin,open:{...s.cabin.open,top:[1.86,.50,1.36]}},trimming:trims[i]}];}));
const chrom={count:5,width:.032,lip:.022,twist:0,dish:.025,polished:true,bright:true,cap:'#dfdfd9',tone:'#d9d9d4',hub:true};
export const wheels=Object.fromEntries(k.map((key,i)=>[key,{...chrom,...i===1?{front:{...chrom,count:12,width:.009,dish:.008}}:{front:{...chrom,count:10,width:.011,dish:.008}}}]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){
 const flags=[{physicalHiBoyStyle:{frame:'#a18e29',seat:'#18191a',insert:'#18191a'}},{},{physicalHiBoyStyle:{frame:'#171719',seat:'#f1eee6',insert:'#a42429',center:true}}];
 return Object.fromEntries(k.map((key,i)=>[key,alias(p[i].features(kit,flags[i])[d[i]],d[i])]));
}
export function openers(){return {};}
export const pack={shapes,wheels,features,openers};
