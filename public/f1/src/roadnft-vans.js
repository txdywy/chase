// Two panel vans of the NFT series on the bodies that the convention cars have for the same castings: the Chevrolet of 1955 (roadconv-g.js) and
// the lowered GMC of 1964 (roadconv-q.js), each with the wheels, the rings in them and the colours of its own edition.
import {donorPack} from './road100-donor.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {pack as panel55} from './road12o.js?v=4';
import {pack as gmc64} from './road16e.js?v=1';
import {panelVan} from './roadconv-g.js?v=3';
import {gmcVan} from './roadconv-q.js?v=3';
import {glazed} from './roadconv-kit.js?v=2';
// a bright or coloured ring at the edge of each rim: [colour, material, half its width]
const rims=(c,m,w=.011)=>(ctx,kit)=>{
 const {g,G,hero,close,hi,twin,spec}=ctx;if(!hi)return;
 for(const rear of [false,true]){const x=(rear?G.trackR:G.trackF)/2,y=rear?G.rR:G.rF,z=rear?G.zr:G.zf,h=(rear?G.wR:G.wF)/2,r=(rear?spec.tyres.rimR:spec.tyres.rimF)*.0127;
  twin(()=>g.lathe([x,y,z],[[r+w,h+.003],[r+w*.5,h+.010],[r-w,h+.009],[r-w*1.3,h-.004]],{segs:hero?52:close?36:18,c:kit.lin(c),m:m(kit),e:[x,y,z,rear?1:2]}));}
};
const chevy=panelVan({after:glazed('#20262b')}),gmc=gmcVan({bumper:'#141518',steel:[.34,.05,.35],face:'#131417',shut:'#4a4c4f',row:{}});
// the black panel round the lamps of the GMC, with the three letters that stood on it before
const badge=(ctx,kit)=>{
 const {g,prow,blob,hi,close}=ctx,{C,LENS,lin}=kit,{letters}=clubTools(kit),ink=lin('#101115');
 if(hi)ctx.twin(()=>blob(prow,[[-.02,.500,.690],[.420,.500,.690],[.440,.512,.678]],ink,C(.38,.06,.30),.022,{n:close?10:5,across:3,r0:0,r1:.014}));
 if(hi)letters(g,(x,y,l)=>prow(-x,y,l),'GMC',0,.594,.400,.100,lin('#ecebe3'),LENS,{lift:.032,pen:.205,flip:true});
};
// (the roof in black: what faces up above the gutter)
const roof=({g,paint},{lin,C})=>{const v=g.v,c=lin('#17181b'),m=C(.30,.05,.55);for(let k=0;k<v.length;k+=17)if(v[k+1]>1.50&&v[k+4]>.45&&[0,1,2].every(j=>Math.abs(v[k+6+j]-paint[j])<1e-4)){for(let j=0;j<3;j++)v[k+6+j]=c[j];m.forEach((q,j)=>v[k+9+j]=q);}};
const own=v=>({shape:v.shape,after:v.after,drop:v.drop});
export const vans=donorPack([
 {pack:panel55,car:'panel55',...own(chevy),cars:{'nft-hrx25':{after:rims('#e6e9ea',k=>k.METAL)}}},
 {pack:gmc64,car:'gmc64',...own(gmc),cars:{'nft-hxn07':{shape:{trimming:['#1b1c1f','#2a2b2f']},after:(...a)=>{roof(...a);badge(...a);rims('#f47222',k=>k.C(.15,.04,.86))(...a);}}}},
]);
