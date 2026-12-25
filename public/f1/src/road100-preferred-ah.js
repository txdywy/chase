import {pack as AB} from './road100-preferred-ab.js?v=1';
import {pack as F} from './road100-early-f.js?v=1';
import {pack as M} from './road100-mid-a.js?v=1';
import {pack as L} from './road100-late-b.js?v=1';
import {pack as E} from './road100-99-e.js?v=1';
const keys=['100-27009-ford','100-27009-merc','100-27009-buick'],donors=['100-20287-magenta','100-17632-merc49','100-20280-pink'];
const ford=AB.shapes[donors[0]],merc=F.shapes[donors[1]],wood=E.shapes[donors[2]],rt=AB.wheels[donors[0]];
export const shapes={[keys[0]]:{...ford,trimming:['#f2ede1','#dedbd1',true]},[keys[1]]:{...merc,trimming:['#f2ead8','#e8e5da',true]},[keys[2]]:{...wood,cabin:{...wood.cabin,paint:'#e1bd75',cap:null},trimming:['#70417d','#593461',true]}};
const red={...rt,tone:'#bb232c',cap:'#cf222b',bright:false,polished:false,wall:[.007,.070],holes:null,count:9};
export const wheels={[keys[0]]:{...red,front:{...rt.front,tone:'#bb232c',cap:'#cf222b',bright:false,polished:false,wall:[.007,.067],holes:null,count:9}},[keys[1]]:F.wheels[donors[1]],[keys[2]]:{...E.wheels[donors[2]],wall:[.009,.066]}};
const alias=(f,key)=>(c,...a)=>{const old=c.key;c.key=key;try{return f(c,...a);}finally{c.key=old;}};
export function features(kit){const{C,lin,grid,range,CHROME}=kit,ff=M.features(kit,{graffiti:true,coupe1999:true}),lf=L.features(kit,{merc49Pillar:'#22ad74'}),ef=E.features(kit,{driveInWood:true}),white=lin('#f5eee1'),black=lin('#182022'),mat=C(.52,.03,.34);
 const hot=c=>{alias(ff['hundred-54508'],'hundred-54508')(c);const{g,G,hi,close,dz,screen,twin}=c;
  // Exact white fabric roof insert plus checkerboard firewall behind exposed engine.
  if(screen)twin(()=>grid(g,range(close?14:hi?9:5,t=>range(close?8:4,u=>{const p=screen(1,.10+.76*t,u*(.72+.075*Math.sin(t*Math.PI)));p[1]+=.007;return p;})),white,mat,true));
  // Solid red wheel centers and a raised fine bright rim on the actual 27009 edition.
  const disc=lin('#c9282b'),bright=lin('#dddcd3');twin(()=>{for(const [x,z,r,w,flag] of [[G.trackF/2,G.zf,G.rF,G.wF,2],[G.trackR/2,G.zr,G.rR,G.wR,1]]){
   g.lathe([x,r,z],[[r*.64,w/2+.029],[r*.56,w/2+.031],[r*.51,w/2+.026],[r*.29,w/2+.035],[r*.18,w/2+.042],[.001,w/2+.042]],{segs:close?40:hi?16:10,c:disc,m:mat,e:[x,r,z,flag]});
   g.lathe([x,r,z],[[r*.66,w/2+.030],[r*.61,w/2+.035],[r*.58,w/2+.033]],{segs:close?40:hi?16:10,c:bright,m:CHROME,e:[x,r,z,flag]});
  }});
  const nx=8,ny=5;for(let ix=0;ix<nx;ix++)for(let iy=0;iy<ny;iy++){const x=-.38+ix*.095,y=.70+iy*.071;const d=1.435;grid(g,[[[x,y,dz(d)],[x+.095,y,dz(d)]],[[x,y+.071,dz(d)],[x+.095,y+.071,dz(d)]]],(ix+iy)%2?white:black,mat,true);}
 };
 const mercury=c=>{const {g,prow,hi,twin}=c,cream=lin('#eee9d4'),steel=lin('#e4e2d8');
  // Ivory nose wraps over the actual leading face. Chrome teeth sit above this surface.
  grid(g,range(hi?26:10,t=>{const x=-.74+1.48*t;return [prow(x,.39,.004),prow(x,.76,.006)];}),cream,mat,true);
  alias(lf['hundred-j0409'],'hundred-j0409')(c);
  const n=hi?14:8;for(let i=0;i<n;i++){const x=-.56+1.12*i/(n-1);g.tube([prow(x,.438,.046),prow(x,.60,.046)],.017,.017,{sides:hi?8:5,c:steel,m:CHROME,up:[0,0,1]});}
  twin(()=>{const {pane,rail,S}=c;if(!pane||!rail)return;const j=S.cabin.door;for(const off of [-.11,.11]){const d=j+off,lo=c.bonnet(d,S.cabin.base)[1]-.013,hi0=rail(d)[1];g.tube([pane(d,lo),pane(d,hi0)],.010,.010,{sides:6,c:steel,m:CHROME,up:[0,0,1]});}});
 };
 return {[keys[0]]:hot,[keys[1]]:mercury,[keys[2]]:alias(ef[donors[2]],donors[2])};}

export function openers(kit,more){const e=E.openers(kit,more);return {[keys[2]]:alias(e[donors[2]],donors[2])};}
export const pack={shapes,wheels,features,openers};
