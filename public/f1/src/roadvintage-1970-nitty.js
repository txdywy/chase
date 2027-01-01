// Original Hong Kong 1970 6405 Nitty Gritty Kitty, copper Spectraflame
// #1 roundels and two white racing stripes factory-applied. The later
// same-casting donor is used for cross-sections only; original fixed
// door, wheel faces, original blue plastic and period decoration are local.
import{SHAPES09T,WHEELS09T,features09t}from'./road09t.js?v=3';
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=4';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const key='vintage-6405-hk-copper-1',base=SHAPES09T.nitty;
const white=lin('#f0eee4'),ink=lin('#242529'),glass=lin('#83aebf'),cast=lin('#c7c7bf');
const shape={...base,eliteCompactLOD:true,cabin:{...base.cabin,glassTint:'#83aebf',periodSeat:true,sideOpen:true},trimming:['#e0d9b9','#c7bea2',true],rake:-.012,arches:[[.397,.012,0,1],[.436,.010,0,1]]};
const wheel={...WHEELS09T.nitty,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,count:5,taper:[.60,.95,1.45,2.05],tone:'#c2c3bf',cap:'#d9dbd1'};
function features(kit){const donor=features09t(kit).nitty,{C,grid,range}=kit,{letters}=clubTools(kit),mat=C(.50,.03,.27);return {[key]:ctx=>{
 const{g,G,hi,close,hero,paint,PAINT,side,bonnet,screen,dz}=ctx;const first=g.n;donor(ctx);
 // No mirror on the original casting and no invented GRITTY plate or
 // modern tail-lamp glow. Original zinc bumper and integral spoiler remain.
 const keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);const drop=q.every(j=>{let k=j*STRIDE,d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1];return j>=first&&((x>.79&&d>1.72&&d<2.06&&y>.900)||(x<.145&&d>4.802&&y>.657&&y<.766)||(x>.64&&d>1.30&&d<1.99&&y<.400&&y>.18));});if(!drop)keep.push(...q);}g.i=keep;
 // Compact removed donor fragments so the model bounds describe visible geometry.
 const map=new Map(),verts=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=verts.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)verts.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=verts;g.i=ix;g.n=verts.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){if(g.v[k+9]===K.LIGHT){g.v[k+9]=K.COLOR;g.v[k+10]=.45;g.v[k+11]=.03;g.v[k+12]=.32;}if(g.v[k+9]===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=glass[j];g.v[k+11]=.90;}const d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1],a=g.v.slice(k+6,k+9);if(g.v[k+16]===0&&x<.52&&d>.34&&d<1.29&&y>.51&&((g.v[k+9]===K.COLOR&&a[0]>.12&&a[0]>a[1]*3&&a[0]>a[2]*3&&!paint.every((q,j)=>Math.abs(q-a[j])<1e-6)&&!paint.every((q,j)=>Math.abs(q*.62-a[j])<1e-6))||g.v[k+9]===K.RUBBER)){for(let j=0;j<3;j++)g.v[k+6+j]=cast[j];g.v[k+9]=K.METAL;g.v[k+10]=.36;g.v[k+11]=.69;g.v[k+12]=.33;}}
 // Roundels on both actual side panels: physical HK copper #1 photo.
 for(const s of[-1,1]){const p=(x,y,l)=>{const a=side(2.375-s*x,y,l);return[s*a[0],a[1],a[2]];};grid(g,range(hero?32:close?22:hi?14:8,u=>{let a=2*Math.PI*u;return[p(.228*Math.cos(a),.700+.188*Math.sin(a),.012),p(0,.700,.012)];}),white,mat,s<0);
 letters(g,p,'1',0,.703,.230,.265,ink,mat,{lift:.018,pen:.22,gap:1.12,flip:s<0});}
 // Period printed two parallel ivory stripes follow roof crown and fixed
 // boot/cowl panels. The center gap is the original copper body color.
 for(const s of[-1,1]){
  grid(g,range(hero?28:close?16:hi?10:5,u=>[.012,.190].map(w=>{const a=screen(1,u,w);return[s*a[0],a[1]+.009,a[2]];})),white,mat,s<0);
  for(const [a,b] of[[1.366,1.565],[3.737,4.50]])grid(g,range(hero?25:close?14:hi?8:5,u=>[.010,.118].map(x=>{const p=bonnet(a+(b-a)*u,x,.010);return[s*p[0],p[1],p[2]];})),white,mat,s<0);
 }
 // Add original red lines on low LODs (donor's detailed lines only render at close range).
 if(!hi){const{hoop}=parts26(kit);for(let k=0;k<2;k++){const R=k?G.rR:G.rF;hoop({...ctx,hi:true},k,[[R-.018,.003],[R-.035,.003]],[.72,.016,.020],kit.enamel,10);}}
}};}
export const pack={shapes:{[key]:shape},wheels:{[key]:wheel},features,openers:()=>({})};
