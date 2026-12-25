import {pack as E} from './road100-99-e.js?v=1';
import {pack as AC} from './road100-preferred-ac.js?v=1';
import {pack as AE} from './road100-preferred-ae.js?v=1';
import {pack as LG} from './road100-late-g.js?v=2';
import {STRIDE} from './mesh.js?v=5';
const keys=['100-21906-firewood','100-26784-belair-brown','100-26799-ford-blue','100-26799-ford-orange','100-26805-belair-blue'];
const ds=['100-20280-red','100-20973-belair','100-22330-ford40','100-22330-ford40','100-20973-belair'],packs=[E,AC,AE,AE,AC];
export const shapes=Object.fromEntries(keys.map((k,i)=>{const d=packs[i].shapes[ds[i]];
 if(i===0)return[k,{...d,cabin:{...d.cabin,paint:'#e4c68a',cap:null},trimming:['#c58e4c','#80572c',true]}];
 if(i===1)return[k,{...d,cabin:{...d.cabin,paint:'#9e9381'},trimming:['#713536','#e5ded1',true]}];
 if(i===4)return[k,{...d,cabin:{...d.cabin,paint:undefined},trimming:['#d1d6d7','#b6bdc3',true]}];
 return[k,{...d,cabin:{...d.cabin,paint:i===2?'#efeee6':'#e1c99b',cap:i===2?'#efeee6':'#e1c99b'},trimming:['#ede8e0','#a8a8a0',true]}];
}));
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,{...packs[i].wheels[ds[i]],...(i===4?{tone:'#c8a44c',cap:'#d8b85b',bright:true,polished:true}:{}),...(i===0?{wall:[.016,.059]}:{})}]));
const wr=(f,key)=>(c,p)=>{const k=c.key;c.key=key;try{return f(c,p)}finally{c.key=k;}};
export function features(kit){const e=E.features(kit,{physicalFirewood:true}),ac=AC.features(kit),ae=AE.features(kit),gold=LG.features(kit,{goldLowrider:true});return Object.fromEntries(keys.map((k,i)=>[k,i===0?wr(e[ds[i]],ds[i]):i===1?wr(gold['100-54550'],'100-54550'):i===4?wr(ac[ds[i]],ds[i]):wr(ae[ds[i]],ds[i])]));}
export function openers(kit,more){const e=E.openers(kit,more),ac=AC.openers(kit,more),ae=AE.openers(kit,more),{lin,CHROME,C,pair}=kit,{tools}=more;
 const steel=lin('#b6b8b8'),dark=lin('#4b5053'),mat=C(.55,.07,.20);
 const low=(c,p)=>{wr(ac[ds[1]],ds[1])(c,p);const {g,G,S}=c,{rod}=tools(c);
  // Illustrative hydraulic connecting struts: visible between body and axle when raised.
  // Physical lowrider adjustment is documented; these unobtrusive links are not claimed as a measured mechanism.
  for(const [d,r,track] of [[S.front,G.rF,G.trackF],[S.front+G.WB,G.rR,G.trackR]])pair(g,()=>{
   const x=track*.38,z=d-.20,y=r-.07;rod([[x,y,z],[x,y+.07,z]],.050,dark,mat,12);
   const first=g.n;rod([[x,y,z],[x,y+.19,z]],.031,steel,CHROME,12);
   for(let j=first;j<g.n;j++){const o=j*STRIDE;g.v[o+13]=0;g.v[o+14]=y;g.v[o+15]=0;g.v[o+16]=20.5;}
  });
 };
 return Object.fromEntries(keys.map((k,i)=>[k,i===1||i===4?low:wr((i===0?e:ae)[ds[i]],ds[i])]));}

export const pack={shapes,wheels,features,openers};
