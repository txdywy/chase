import {pack as AD} from './road100-preferred-ad.js?v=1';
import {pack as EF} from './road100-early-f.js?v=2';
import {pack as MD} from './road100-mid-d.js?v=1';
import {pack as LG} from './road100-late-g.js?v=6';
import {clubTools} from './roadclub.js?v=5';
const k=['100-29216-eldorado-woody','100-29217-merc49','100-29361-big-mutha','100-29784-mazmanian'],d=['100-20977-woodie','100-17632-merc49','100-54519','100-54552'],P=[AD,EF,MD,LG];
const tr=[['#262626','#202123',true],['#ac2428','#91202a',true],['#222225','#2c2d31',true],['#202123','#262728',true]];
export const shapes=Object.fromEntries(k.map((key,i)=>{const s=P[i].shapes[d[i]];return[key,{...s,trimming:tr[i],...(i===3?{
 // Actual 29784 compact gasser's higher rounded roof and broad solid
 // rear sail, rather than the generic five-window donor.
 roof:s.roof.map(([d,y])=>[d,y+.17*Math.exp(-(((d-2.24)/.83)**2))]),
 cabin:{...s.cabin,door:2.39,quarter:2.55,header:.16,drop:.24,closed:true,pillarless:true}
 }:{})}];}));
const r={...EF.wheels[d[1]],count:10,width:.012,holes:[.082,.001,1],wall:[.005,.085],tone:'#bd242b',cap:'#c2292e',polished:false,bright:false,dish:.008};
const noWall=w=>{const {wall,...rest}=w;return rest;};
export const wheels=Object.fromEntries(k.map((key,i)=>{const w=P[i].wheels[d[i]];return[key,i===0?noWall(w):i===1?r:i===2?{...w,wall:[.008,.052]}:{...w,count:5,holes:[.087,.014,1],dish:.031,front:{...w.front,count:5,holes:[.066,.012,1],dish:.011}}];}));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a)}finally{c.key=old;}};
export function features(kit){const ad=AD.features(kit,{physicalNoBoards:true}),ef=EF.features(kit,{physicalMercPlate:'LIMBO',physicalMercPillar:'#202123',physicalMercLimbo:true}),md=MD.features(kit,{physicalBigDreamz:true}),lg=LG.features(kit),{C,CHROME,lin,grid,range}=kit,{shop,letters}=clubTools(kit),yellow=lin('#e7d631'),m=C(.26,.04,.66),chrome=lin('#dadbd4');
 const woody=c=>{alias(ad[d[0]],d[0])(c);const{rod,drum}=shop(c);rod([[0,.31,5.72],[0,.31,5.96],[0,.34,6.015]],.035,chrome,CHROME,8);drum([0,.36,6.015],'y',[[.065,-.026],[.060,.04],[.001,.06]],chrome,CHROME,12);};
 const mercury=c=>{const {g,hi,prow,stern,twin,G}=c;grid(g,range(hi?18:8,t=>[prow(-.77+1.54*t,.36,.003),prow(-.77+1.54*t,.86,.003)]),yellow,m,true);alias(ef[d[1]],d[1])(c);
 // LIMBO's rear has no bumper, only two chromed round exhaust outlets.
 twin(()=>{const p=stern(.45,.25,.035),{drum}=shop(c);drum([p[0],p[1],p[2]-G.z0],'z',[[.046,-.04],[.055,.008],[.047,.025],[.029,.025],[.026,.005]],chrome,CHROME,hi?12:6);});};
 const mazmanian=c=>{alias(lg[d[3]],d[3])(c);const {g,hi,close,pane,twin,side,line}=c,white=lin('#f4eedb');
  // Raised number on the cast red sail panel is real print, not a texture
  // accidentally clipped by the glass. White side trim and actual stripes.
  if(hi&&pane)for(const sign of [-1,1]){const at=(x,y,l)=>{const p=pane(2.72-sign*x,y);return[sign*(p[0]+.024+l),p[1],p[2]];};letters(g,at,'36',0,1.195,.34,.208,white,m,{pen:.16});if(close){letters(g,at,'AG',-.235,1.24,.12,.062,white,m,{pen:.15});letters(g,at,'S',-.235,1.15,.063,.055,white,m,{pen:.15});}}
  twin(()=>line(side,[[.15,.88],[1.34,.96],[1.48,.95],[2.42,.95],[2.62,.96],[3.18,.98],[3.74,.88]],.018,chrome,CHROME,.021,true));};
 return {[k[0]]:woody,[k[1]]:mercury,[k[2]]:alias(md[d[2]],d[2]),[k[3]]:mazmanian};}
export function openers(kit,more){const ad=AD.openers(kit,more),md=MD.openers(kit,more),lg=LG.openers(kit,more);return {[k[0]]:alias(ad[d[0]],d[0]),[k[2]]:alias(md[d[2]],d[2]),[k[3]]:alias(lg[d[3]],d[3])};}
export const pack={shapes,wheels,features,openers};
