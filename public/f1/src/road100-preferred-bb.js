import {pack as MC} from './road100-mid-c.js?v=1';
const k='100-29214-pro-mod',d='hundred-54528',s=MC.shapes[d];
export const shapes={[k]:{...s,cabin:{...s.cabin,paint:'#eee7dc',cap:'#eee7dc',own:true},trimming:['#202123','#28292a']}};
export const wheels={[k]:MC.wheels[d]};
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){return {[k]:alias(MC.features(kit,{physicalBds:true})[d],d)};}
export function openers(kit,more){const {carve,tools}=more,{C,METAL,CHROME,lin,tint,pair}=kit,black=lin('#212123'),chrome=lin('#d6d6d2'),red=lin('#a32225'),mat=C(.40,.05,.46);
return {[k]:(c,parts)=>{const {g}=c,{box,rod}=tools(c),hinge=[21,0,0,0];carve(c,[{pick:(p,t)=>t<parts.cabin,cut:[[0,0,1,1.40]],hinge,back:(r,t)=>[.011,tint(c.paint,.58),c.PAINT]},{pick:(p,t)=>t>=parts.features&&t<(c.bdsClipEnd??parts.features)&&p[2]<1.40,hinge}],kit);
 // The fixed engine and front axle remain in place as the whole clip separates.
 box(0,.43,.77,.48,.32,.69,red,METAL);box(0,.66,.89,.40,.19,.57,chrome,CHROME);box(0,.31,.25,.73,.13,.14,red,mat);
 pair(g,()=>{for(let i=0;i<4;i++){const d=.56+i*.15;rod([[.23,.62,d],[.39,.50,d+.10],[.53,.36,d+.18]],.024,chrome,CHROME,8);}rod([[.34,.28,.13],[.39,.29,1.46]],.041,red,mat,9);});
 }};}
export const pack={shapes,wheels,features,openers};
