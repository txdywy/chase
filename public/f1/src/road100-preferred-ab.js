import {pack as E} from './road100-early-e.js?v=1';
import {pack as F} from './road100-early-f.js?v=1';
import {pack as M} from './road100-mid-a.js?v=1';
const V='100-20440-c67',H='100-19025-ford',R='hundred-54508',keys=['100-20284-black','100-20284-white','100-20287-magenta','100-20287-teal'];
const v=E.shapes[V],h=F.shapes[H],baseWheel=E.wheels[V];
export const shapes=Object.fromEntries(keys.map((k,i)=>[k,i<2?{...v,trimming:i===0?['#751c29','#591b25',true]:['#e7e9e6','#313436',true]}:{...h,cabin:{...h.cabin,header:.13,round:.026,margin:[.64,.57]},trimming:['#eee9df','#d6d3cd',true]}]));
const solid={...M.wheels[R],count:9,width:.010,holes:null,tone:'#d2d0c5',cap:'#c7c5bc',dish:.021,bright:true,polished:true,front:{...M.wheels[R].front,count:9,width:.010,holes:null,tone:'#d2d0c5',cap:'#c7c5bc',dish:.018,bright:true,polished:true}};
export const wheels=Object.fromEntries(keys.map((k,i)=>[k,i===0?{...baseWheel,count:6,holes:null,width:.021,dish:.024}:i===1?{...baseWheel,count:5,holes:[.116,.031,1],dish:.018}:solid]));
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){const A=E.features(kit,{c2Badge:false}),B=M.features(kit,{graffiti:true,coupe1999:true}),{C,CHROME,lin,grid,range}=kit,ivory=lin('#f1eee6'),chrome=lin('#d9d7d0'),satin=C(.56,.025,.35);
 const ford=(c)=>{alias(B[R],R)(c);const{g,G,hi,close,twin,screen}=c;
  // Whitewalls move with each axle. Cream roof insert is inset, never across windows.
  twin(()=>{for(const [x,z,r,w,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){g.lathe([x,r,z],[[r-.015,w/2+.010],[r-.026,w/2+.017],[r*.69,w/2+.017],[r*.67,w/2+.010]],{segs:close?48:hi?16:12,c:ivory,m:satin,e:[x,r,z,flag]});g.lathe([x,r,z],[[r*.62,w/2+.022],[r*.58,w/2+.028],[r*.53,w/2+.027],[r*.46,w/2+.013],[r*.40,w/2+.015],[r*.32,w/2+.024],[r*.19,w/2+.034],[.001,w/2+.034]],{segs:close?32:hi?10:8,c:chrome,m:CHROME,e:[x,r,z,flag]});if(close)for(let j=0;j<8;j++){const a=j*Math.PI/4,rr=r*.37;g.lathe([x,r+rr*Math.cos(a),z+rr*Math.sin(a)],[[r*.036,w/2+.017],[r*.041,w/2+.025],[.001,w/2+.029]],{segs:6,c:chrome,m:CHROME,e:[x,r,z,flag]});}}});
  if(screen)twin(()=>grid(g,range(close?14:hi?9:5,t=>range(close?8:4,u=>{const p=screen(1,.10+.76*t,u*(.72+.075*Math.sin(t*Math.PI)));p[1]+=.007;return p;})),ivory,satin,true));
 };
 return Object.fromEntries(keys.map((k,i)=>[k,i<2?alias(A[V],V):ford]));
}
export function openers(kit,more){const A=E.openers(kit,more);return {[keys[0]]:alias(A[V],V),[keys[1]]:alias(A[V],V)};}
export const pack={shapes,wheels,features,openers};
