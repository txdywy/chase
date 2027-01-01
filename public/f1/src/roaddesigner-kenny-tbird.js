// The Custom T-Bird that Kenny Scharf painted for the collectors' shop in 2025, HXD50: redrawn from its photographs on the garage's own body of
// this casting. The roof is the body's colour, the side windows are open, seats and wheel are white, and the frame of the screen and the lip over
// the mouth are red. The creatures on the sides, the roof, the bonnet and the boot are painted with the car's other artwork (roaddesigner-data.js).
import {donorPack,inside} from './road100-donor.js?v=2';
import {pack as house} from './road18b.js?v=2';
import {recoat,alike} from './road100-fine.js?v=1';
import {bare,rims} from './roadhouse.js?v=1';
const BLACK='#121214',RED='#c8202c';
const after=(ctx,kit,t,first)=>{
 const {lin,C}=kit,cover=lin(BLACK),red=lin(RED),coat=C(.20,.05,.75);
 recoat(ctx,0,([x,y,d],q)=>y>1.0&&d>1.6&&(x>.64||y>1.375||x>.57&&y>1.24||d>3.40)&&alike(q,cover),ctx.paint,ctx.PAINT);
 recoat(ctx,0,([x,y,d],q,m)=>alike(q,ctx.paint)&&alike(m,ctx.PAINT)&&(d>1.60&&d<2.06&&y>1.045&&y<1.392&&x>.50||d<.056&&y>.840&&y<.935),red,coat);
 // (no plate in the dip of the bumper behind)
 if(!ctx.far)kit.grid(ctx.g,[.474,.520,.570,.618].map((y,i)=>kit.range(4,t=>ctx.stern((t*2-1)*.20,y,[.040,.056,.058,.040][i]))),kit.steel,kit.CHROME,true);
 // (a thin red line under the mouth, over the bumper)
 if(ctx.hi)ctx.twin(()=>ctx.line(ctx.prow,[[0,.548],[.700,.548],[.790,.566],[.836,.612],[.846,.700],[.836,.790]],.012,red,coat,.030));
};
export const pack=donorPack([{pack:house,car:'tbird',cars:{'designer-hxd50':{open:true,
 shape:{cabin:{paint:BLACK,matt:false,sideOpen:true,periodSeat:true},cuts:[[0,.03,.08,.14,.22,.32,.43,.55,.68,.82,1],[0,.09,.20,.36,.55,.76,1]],trimming:['#f1f0e8','#e3e3dc',true]},
 wheel:{...bare},drop:inside([.84,1.10,.95,1.12,1.90,2.12]),after:(...a)=>{after(...a);rims('redline',{light:true,c:'#d8dadc',cap:'#9a9ea2'})(...a);}}}}]);
