import {pack as L} from './road100-late-d.js?v=1';
const keys=['100-29699-cad-black','100-29699-cad-purple'],d='100-m3687',s=L.shapes[d];
export const shapes={[keys[0]]:{...s,trimming:['#77282f','#6b2631',true]},[keys[1]]:{...s,trimming:['#eee9e4','#d8d5ce',true]}};
export const wheels=Object.fromEntries(keys.map(k=>[k,{...L.wheels[d],wall:[.004,.090],tone:'#d8d8d5',cap:'#d9d9d6'}]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){const f=L.features(kit)[d],{lin,C,grid,range,CHROME}=kit,white=lin('#f5f1e6'),bright=lin('#e5e4df'),mat=C(.5,.05,.25);
 const detail=c=>{alias(f,d)(c);c.twin(()=>c.g.tube([[.89,1.110,c.dz(4.06)],[.92,1.165,c.dz(4.48)],[.89,1.205,c.dz(5.00)],[.82,1.225,c.dz(5.44)],[.77,1.24,c.dz(5.80)]],.012,.012,{sides:c.hi?9:5,c:bright,m:CHROME,up:[0,1,0]}));};
 const flame=c=>{grid(c.g,range(c.hi?24:10,t=>{const x=-.82+1.64*t;return [c.front(x,.34,.004),c.front(x,.83,.005)];}),white,mat,true);detail(c);};
 return {[keys[0]]:flame,[keys[1]]:detail};}
export function openers(kit,more){const f=L.openers(kit,more)[d];return Object.fromEntries(keys.map(k=>[k,alias(f,d)]));}
export const pack={shapes,wheels,features,openers};
