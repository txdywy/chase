// 2001 Mattel Christmas gift, Elwoody. Independent physical edition, not
// the orange/white 2002 boxed 54509. Period casting photographed from all
// directions; the employee car has plated gold hood, roof and window frames.
// On the timbered Buick of road06d.js, the body of the same casting in the 100% series: here the house and the lid are plated.
import {pack as buick} from './road06d.js?v=1';
import {donorPack} from './road100-donor.js?v=2';
import {alike,recoat} from './road100-fine.js?v=1';
import {lin} from './mesh.js?v=5';
const key='employee-2001-54509',GOLD=lin('#c4a557'),LINE=lin('#7c6228');
const PALE=lin('#dcc078'),OAK=lin('#8a4418'),BOARDS=['#e6c878','#d8b050'].map(c=>lin(c));
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),EDGE=d=>.280+.340*smooth((d+.05)/1.45);
// the two boards in the back were not fitted to this one
const boards=(p,c)=>BOARDS.some(b=>alike(c.slice(0,3),b))||alike(c.slice(0,3),OAK)&&p.every(([x,y,d])=>x<.35&&y>1.10&&y<1.40&&d>3.2);
const plate=(ctx,kit)=>{
 const {g,G,paint,PAINT}=ctx,{C}=kit,gold=C(.15,.90,.50),v=g.v;
 for(let k=0;k<v.length;k+=17)if(v[k+9]===PAINT[0]&&[0,1,2].every(j=>Math.abs(v[k+6+j]-paint[j])<1e-4)){
  const x=Math.abs(v[k]),y=v[k+1],d=v[k+2]-G.z0,lid=d<1.490&&y>.84&&x<EDGE(d)+.004&&v[k+4]>-.2,house=y>1.026&&d>1.50&&d<4.80&&x<.86&&(d<4.55||y>1.09);
  if(lid||house){for(let j=0;j<3;j++)v[k+6+j]=GOLD[j];gold.forEach((q,j)=>v[k+9+j]=q);}
 }
 recoat(ctx,0,(p,c,m)=>alike(c,PALE)&&Math.abs(m[1]-.40)<.01,GOLD,gold);recoat(ctx,0,(p,c)=>alike(c,OAK),LINE,C(.30,.70,.25));
};
const goldTone={tone:'#b69b50',cap:'#d0b46d'};
export const pack=donorPack([{pack:buick,car:'buick50',drop:boards,after:plate,shape:{trimming:['#f4eee0','#d9d2c2',true]},wheel:goldTone,hinge:[7,0,.960,1.670],cars:{[key]:{open:true}}}]);
