// HJP38 original 2022 BAPE collaboration: same premium gullwing casting
// as the 300 SL, with its own silver RR Exotic five-spoke rims, brown
// interior, light smoke glass, 1993 BAPE plate, and native vector camo atlas.
import{roadPack}from'./roadmodels.js?v=60';import{donorPack}from'./road100-donor.js?v=2';import{five}from'./road100-trim.js?v=1';import{clubTools}from'./roadclub.js?v=5';import{lin,STRIDE}from'./mesh.js?v=5';
const key='designer-hjp38',base=roadPack('sl300'),wheel={...five,count:5,visualRatio:.739,width:.034,lip:.019,dish:.019,bright:true,polished:true,hub:true,cap:'#9a9da0',tone:'#d5d7d6',taper:[1.13,.84,.92,1.22],lace:undefined};
const after=(ctx,kit)=>{const{g,G,hi,close,twin,stern,front,side,bonnet,paint,PAINT,dz,blob,line}=ctx,{METAL,CHROME,steel,range,grid,C}=kit;const black=lin('#161716'),ivory=lin('#e8d07e'),chrome=lin('#d3d6d4'),satin=C(.42,.07,.30);
 // Official black California BAPE vanity plate, with the brand's 19/93 date.
 const f=(x,y,l)=>stern(x,y,l);grid(g,range(hi?12:5,u=>range(hi?5:2,v=>f(-.172+.344*u,.365+.117*v,.016))),chrome,METAL,true);
 grid(g,range(hi?12:5,u=>range(hi?5:2,v=>f(-.162+.324*u,.374+.095*v,.022))),black,satin,true);
 const{letters}=clubTools(kit);if(hi){letters(g,(x,y,l)=>f(x,y,l+.026),'BAPE',0,.411,.188,.054,ivory,satin,{pen:.16});letters(g,(x,y,l)=>f(x,y,l+.027),'19',-.114,.453,.044,.021,ivory,satin,{pen:.16});letters(g,(x,y,l)=>f(x,y,l+.027),'93',.114,.453,.044,.021,ivory,satin,{pen:.16});}
 // Raised three-spoke centre and polished grille surround.
 if(hi){
  const p=front(0,.496,.033),n=close?36:16;
  g.lathe(p,[[.111,-.004],[.107,-.016],[.098,-.019],[.091,-.014],[.089,-.004]],{axis:'z',segs:n,c:chrome,m:CHROME});
  for(let j=0;j<3;j++){
   const q=j*Math.PI*2/3;
   g.tube([0,.096].map(r=>[r*Math.sin(q),p[1]+r*Math.cos(q),p[2]-.016]),.009,.009,{sides:close?8:4,c:chrome,m:CHROME});
  }
  twin(()=>{
   line(side,[[1.236,.312],[1.64,.307],[2.24,.302],[2.75,.307],[2.87,.314]],.014,steel,CHROME,.012,true);
   const fog=front(.597,.52,.034);
   g.lathe(fog,[[.045,0],[.043,-.015],[.036,-.018]],{axis:'z',segs:close?18:8,c:chrome,m:CHROME});
   g.lathe(fog,[[.036,-.018],[.027,-.025],[.001,-.028]],{axis:'z',segs:close?18:8,c:lin('#edf1ec'),m:kit.LENS});
   if(close){
    const rim=points=>g.tube(points.map(([d,y])=>{
     const v=ctx.pane(d,Math.min(y,ctx.rail(d)[1]-.006));
     return [v[0]+.008,v[1],v[2]];
    }),.012,.012,{sides:6,c:chrome,m:CHROME});
    rim([[2.674,.939],[2.676,1.105],[2.718,1.119],[2.79,1.086],[2.957,.955],[2.925,.935],[2.674,.939]]);
    for(const y of [.574,.654])line(side,[[1.268,y],[1.394,y+.006],[1.594,y+.005],[1.671,y]],.011,chrome,CHROME,.022,true);
    for(let j=0;j<5;j++){
     const d=1.326+j*.06;
     line(side,[[d,.55],[d+.023,.688]],.005,steel,METAL,.012);
    }
   }
  });
 }
};
const shape={sillFinish:"#196d36",elitePrecisionLOD:true,fan:28,columns:14,
 roof:[[1.66,1.014],[1.82,1.138],[1.98,1.22],[2.14,1.258],[2.34,0],[2.62,1.25],[2.85,1.205],[3.075,1.102],[3.34,1.006]],
 trimming:['#49362b','#35281f',true],cabin:{chrome:true,trim:.018,periodSeat:true,glassTint:'#6f7772',quarter:3.015,separateGlazing:{inset:.013,lip:.005},
 sideProfile:[[1.805,.922,.922],[1.915,.92,1.056],[2.046,.92,1.161],[2.137,.919,1.188],[2.42,.918,1.187],[2.505,.919,1.168],[2.552,.919,1.132],[2.662,.921,1.123],[2.737,.923,1.111],[2.963,.93,.967],[3.015,.936,.936]]},fairing:.15};
const inherited=donorPack([{pack:base,car:'sl300',shape,wheel,cars:{[key]:{open:true,after}}}]);
const oldRug=lin('#5a1a14'),newRug=lin('#49362b');
export const pack={...inherited,openers:(kit,api)=>{const f=inherited.openers(kit,api)[key];return{[key]:(ctx,parts)=>{f(ctx,parts);for(let i=0;i<ctx.g.v.length;i+=STRIDE){const v=ctx.g.v;if(Math.max(...oldRug.map((x,j)=>Math.abs(v[i+6+j]-x)))<.002)for(let j=0;j<3;j++)v[i+6+j]=newRug[j];}}};}};
