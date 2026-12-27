// HJP38 original 2022 BAPE collaboration: same premium gullwing casting
// as the 300 SL, with its own silver RR Exotic five-spoke rims, brown
// interior, light smoke glass, 1993 BAPE plate, and native vector camo atlas.
import{roadPack}from'./roadmodels.js?v=60';import{donorPack}from'./road100-donor.js?v=2';import{five}from'./road100-trim.js?v=1';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';
const key='designer-hjp38',base=roadPack('sl300'),wheel={...five,count:5,width:.023,lip:.022,dish:.026,bright:true,polished:true,hub:true,cap:'#9a9da0',tone:'#d5d7d6',taper:[1.08,.90,1.18,1.45],lace:undefined};
const after=(ctx,kit)=>{const{g,G,hi,close,twin,stern,front,side,bonnet,paint,PAINT,dz,blob,line}=ctx,{METAL,CHROME,steel,range,grid,C}=kit;const black=lin('#161716'),ivory=lin('#e8d07e'),chrome=lin('#d3d6d4'),satin=C(.42,.07,.30);
 // Official black California BAPE vanity plate, with the brand's 19/93 date.
 const f=(x,y,l)=>stern(x,y,l);grid(g,range(hi?12:5,u=>range(hi?5:2,v=>f(-.172+.344*u,.365+.117*v,.016))),chrome,METAL,true);
 grid(g,range(hi?12:5,u=>range(hi?5:2,v=>f(-.162+.324*u,.374+.095*v,.022))),black,satin,true);
 const{letters}=clubTools(kit);if(hi){letters(g,(x,y,l)=>f(x,y,l+.026),'BAPE',0,.411,.188,.054,ivory,satin,{pen:.16});letters(g,(x,y,l)=>f(x,y,l+.027),'19',-.114,.453,.044,.021,ivory,satin,{pen:.16});letters(g,(x,y,l)=>f(x,y,l+.027),'93',.114,.453,.044,.021,ivory,satin,{pen:.16});}
 // Zinc-plated lower cast base; visible bright rocker trim in the product photo.
 if(hi)twin(()=>line(side,[[1.30,.30],[1.8,.285],[2.44,.286],[2.75,.30]],.007,steel,CHROME,.009));
};
const shape={trimming:['#49362b','#35281f',true],cabin:{chrome:true,trim:.021,periodSeat:true,glassTint:'#6f7772'},fairing:.15};
const inherited=donorPack([{pack:base,car:'sl300',shape,wheel,cars:{[key]:{open:true,after}}}]);
const oldRug=lin('#5a1a14'),newRug=lin('#49362b');
export const pack={...inherited,openers:(kit,api)=>{const f=inherited.openers(kit,api)[key];return{[key]:(ctx,parts)=>{f(ctx,parts);for(let i=0;i<ctx.g.v.length;i+=STRIDE){const v=ctx.g.v;if(Math.max(...oldRug.map((x,j)=>Math.abs(v[i+6+j]-x)))<.002)for(let j=0;j<3;j++)v[i+6+j]=newRug[j];}}};}};
