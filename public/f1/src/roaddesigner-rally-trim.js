// Surface-conforming original graphics and fixed expedition hardware.
// All lettering and shapes are constructed on the actual shell; no photos
// or external runtime assets are sampled.
import {clubTools} from './roadclub.js?v=5';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {mix,smooth} from './road100-trim.js?v=1';
export const rgb=lin;
export const ink=lin('#111315'),white=lin('#edece5'),cast=lin('#c6c5bf');
export function stripe(t,d0,d1,low,high,color,lift=.006){
 const {g,side,grid,range,twin,hi}=t; const C=t.C(.51,.04,.28);
 twin(()=>grid(g,range(t.pick(26,18,9,3),u=>{const d=mix(d0,d1,u),top=t.ctx.B(d).yh-t.ctx.S.shoulderAt(d)[1]-.006,up=Math.min(high(d),top),lo=Math.min(low(d),up);return range(hi?3:2,v=>side(d,mix(lo,up,v),lift));}),color,C,false));
}
export function canopyStripe(t,k,a,b,color){
 const {g,screen,grid,range}=t;grid(g,range(t.pick(24,16,8,3),i=>range(t.hi?10:5,j=>{const p=screen(k,mix(a,b,i),mix(-1,1,j));return[p[0],p[1]+.005,p[2]];})),color,t.PAINT??t.C(.23,.045,1),true);
}
export function topStrip(t,a,b,x0,x1,c,lift=.006){
 const {g,bonnet,range,grid}=t;
 grid(g,range(t.pick(24,16,8,3),j=>range(t.hi?5:2,i=>bonnet(mix(a,b,j),mix(x0,x1,i),lift))),c,t.C(.51,.04,.28),true);
}
export function sideText(t,txt,d,y,w,h,c,l=.011,pen=.16){
 const {letters}=clubTools(t.kit);const {g,side}=t;
 for(const s of [-1,1]){
  const at=(x,y,l)=>{const p=side(d-s*x,y,l);return [s*p[0],p[1],p[2]];};
  letters(g,at,txt,0,y,w,h,c,t.C(.54,.04,.24),{lift:l,pen,gap:1.23,flip:s<0});
 }
}
export function hoodText(t,txt,d,y,w,h,c,l=.010,pen=.15,x0=0){
 const {letters}=clubTools(t.kit);letters(t.g,(x,z,l)=>t.bonnet(d+z,x,l),txt,x0,y,w,h,c,t.C(.54,.04,.24),{lift:l,pen,gap:1.23,flip:true});
}
export function rearText(t,txt,x,y,w,h,c,l=.018,pen=.16){
 const {letters}=clubTools(t.kit);letters(t.g,(x,y,l)=>t.stern(x,y,l),txt,x,y,w,h,c,t.C(.50,.03,.26),{lift:l,pen,gap:1.24,flip:true});
}
export function badge(t,d,y,r,color,l=.014){
 t.twin(()=>t.disc((x,y,l)=>t.side(x,y,l),d,y,l,[[r,.0005,0,color,t.C(.48,.03,.25)]]));
}
export function recoatCabin(t,d0,col,y0){
 const {g,G,paint}=t;for(let i=0;i<g.v.length;i+=STRIDE){
  const v=g.v,d=v[i+2]-G.z0;
  // Only actual paint vertices in the separate fixed rear hardtop;
  // never color the transparent glass, seats or exterior road wheels.
  if(d>=d0&&v[i+1]>y0&&v[i+9]===K.COLOR&&v[i+12]>.8&&paint.every((c,j)=>Math.abs(v[i+6+j]-c)<.0001))
   for(let j=0;j<3;j++)v[i+6+j]=col[j];
 }
}
export function lamp(t,x,y,r,depth=.025){
 const M=t.kit.METAL;
 t.disc(t.prow,x,y,depth,[[r*1.13,r,.004,ink,t.satin],[r,.82*r,.009,cast,M],[.82*r,.001,.013,t.clear,t.LENS]]);
}
export function spare(t,center,axis,r,thickness,{face='#27292c',hub='#333438',ring='#686b6c',ribs=20}={}){
 const {g,C,range,grid,turned,spin,hi,pick}=t;const rim=rgb(face),h=rgb(hub),edge=rgb(ring),rubber=t.kit.rubber||C(.76,.02,.14);
 const at=turned([center[0],center[1],t.dz(center[2])],axis);
 const n=pick(36,24,14,9),w=thickness/2;
 spin(g,at,[[r*.56,-w],[r*.83,-w],[r*.98,-w*.83],[r,-w*.58],[r,w*.58],[r*.98,w*.83],[r*.83,w],[r*.56,w]],n,ink,rubber);
 spin(g,at,[[r*.56,w-.008],[r*.53,w+.003],[r*.49,w+.004],[r*.47,w]],n,edge,t.kit.METAL);
 spin(g,at,[[r*.47,w-.005],[r*.20,w-.002],[.001,w+.004]],n,rim,t.satin);
 spin(g,at,[[r*.17,w+.002],[r*.135,w+.012],[.001,w+.012]],n,h,t.kit.METAL);
 if(hi){
  for(let i=0;i<ribs;i++){const a=Math.PI*2*i/ribs;
   grid(g,range(3,j=>{const z=mix(-w*.54,w*.54,j);return [at(r,z,a+.042*j),at(r+.009,z,a+.019+.042*j),at(r+.009,z,a+.078+.042*j),at(r,z,a+.095+.042*j)];}),rgb('#242728'),rubber,true);
  }
  for(let i=0;i<5;i++){const a=2*Math.PI*i/5;
   grid(g,range(4,j=>[at(r*mix(.22,.49,j),w+.006,a-.09),at(r*mix(.22,.49,j),w+.006,a+.09)]),h,t.kit.METAL);
  }
 }
}
export function hazard(t,d,y,w,h,color,n=4){
 for(let j=0;j<n;j++){const z=d+(j-(n-1)/2)*w/n;
  t.twin(()=>t.line(t.side,[[z-.085,y+h/2],[z+.085,y-h/2]],.016,color,t.satin,.014,true));
 }
}
export function patch(t,d0,d1,lo,up,c,l=.006){
 return stripe(t,d0,d1,lo,up,c,l);
}
