// Five genuine 1999/2000 collectible physical variants.
import {CARS as E} from './road100-99-e-data.js?v=1';
import {CARS as AC} from './road100-preferred-ac-data.js?v=1';
import {CARS as AE} from './road100-preferred-ae-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://www.hwcgarage.com/en/vehicle/',B='https://hwcollectorsnews.com/53-bel-air-80mm-1999/',F='https://hwcollectorsnews.com/40-ford-convertible-75mm-1999/',W='https://hwcollectorsnews.com/50s-buick-woody-80mm-1997/';
const rows=[
[2440,'100-21906-firewood','21906',1999,'1950 Buick Firewood Custom','#164ca9','#bd8c4a',80,E.find(c=>c.id===2075),H+'redwood-custom-50-buick-1999-bleu-21906',W,'metalflake'],
[2441,'100-26784-belair-brown','26784',2000,'1953 Chevrolet Bel Air Lowrider Brown','#b6ab98','#713736',80,AC.find(c=>c.id===2419),H+'53-chevy-lowrider-2000-marron-26784',B,'metalflake'],
[2442,'100-26799-ford-blue','26799',2000,'1940 Ford Convertible Blue','#2058d1','#eeeae3',75,AE.find(c=>c.id===2426),'https://www.hwcgarage.com/vehicule/1940-ford-convertible-2000-bleu-26799',F,'enamel'],
[2443,'100-26799-ford-orange','26799',2000,'1940 Ford Convertible Orange','#e97727','#f0e7d2',75,AE.find(c=>c.id===2426),H+'1940-ford-convertible-2000-orange-26799',F,'metalflake'],
[2444,'100-26805-belair-blue','26805',2000,'1953 Chevrolet Bel Air Lowrider Light Blue','#8dbecb','#d1d6d7',80,AC.find(c=>c.id===2419),'https://www.hwcgarage.com/vehicule/53-chevy-lowrider-2000-bleu-26805',B,'metalflake']
];
export const CARS=rows.map(([id,key,sku,rel,name,paint,trim,mm,d,page,hcn],i)=>({...d,id,key,sku,physicalSku:sku,physicalEdition:rel+'-'+key.slice(4),hundredReleaseYear:rel,series:'100% 限定',name:name+' · 100%',short:name,code:'AG'+(i+1),collection:'HOT WHEELS 100% / '+rel+' / '+sku,estimated:true,paint,trim,wheel:i===4?'#c6a34f':'#d2d2cf',castingLengthMm:mm,sources:[['实体照片',page],['真实实体工具',hcn],['实体目录','https://southtexasdiecast.com/hwguide/hwbox.html'],...i===0?[['实物特写','https://hwcollectorsnews.com/wp-content/uploads/2021/11/IMG_7255.jpg']]:[]]}));
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(r[11]),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292c30',paint:'#292c30',coat:idCoat('metalflake')}]}];}));
const Z=(i,d)=>d-([1.02,1.03,.8,.8,1.03][i])-CARS[i].dims.wheelbase/2,S='#cdd0d0',W0='#f2e4b7',Y='#e9d831',R='#dd5738',B0='#84b3d5';
function flames(a,z,d,end,y,w,origin,col){let lo=[],hi=[];for(let j=0;j<=30;j++){const t=j/30,m=d+(end-d)*t,cy=y+.062*Math.sin(4*Math.PI*t+origin)*Math.sin(Math.PI*t),h=w*(1-t)*(.60+.4*Math.sin(3*Math.PI*t+origin)**2);hi.push([z(m),cy+h]);lo.unshift([z(m),cy-h]);}a.fill(col,...hi,...lo);}
function fire(a){const z=d=>Z(0,d);a.both(()=>{
 // Two separate forward-origin flame systems on the actual casting.
 a.fill(Y,[z(.28),.34],[z(.28),.60],[z(.92),.62,z(1.24),.57,z(1.35),.52],[z(1.66),.40,z(1.51),.38,z(1.40),.32],[z(.90),.30],[z(.28),.34]);
 for(let i=0;i<4;i++)for(const [w,col,off] of [[.065,B0,0],[.041,R,.03]])flames(a,z,1.05+i*.06,3.02-i*.25,.32+i*.081,w,1.2+i, col);
 a.fill(Y,[z(3.14),.49],[z(3.24),.61],[z(3.50),.60,z(3.65),.68,z(3.80),.62],[z(4.0),.52],[z(3.72),.47],[z(3.30),.44]);
 for(let i=0;i<3;i++)for(const [w,c] of [[.055,B0],[.034,R]])flames(a,z,3.55+i*.06,5.22-i*.21,.48+i*.11,w,.8+i,c);
 a.word('FIREWOOD',z(4.34),.83,.13,R,{slant:1,squash:.79});a.line(W0,.014,[z(4.0),.905],[z(4.61),.905]);
});}
function bel(a,i){const z=d=>Z(i,d),c=i===1?'#eee6cf':S;
 a.both(()=>{a.line(c,.034,[z(.30),.40],[z(1.42),.40],[z(2.85),.42],[z(3.56),.47],[z(4.35),.50],[z(4.82),.56]);a.line(c,.055,[z(3.30),.44],[z(3.49),.61,z(3.54),.74,z(3.80),.74],[z(4.80),.71]);a.fill(c,[z(1.55),.24],[z(1.69),.39],[z(1.77),.39],[z(1.68),.25]);for(let j=0;j<3;j++)a.line(i===1?'#bcb6a4':'#a1b0b5',.008,[z(1.59+j*.04),.28],[z(1.67+j*.04),.37]);});
 if(i===1)a.top(()=>{for(const x of [-.25,.25])a.line('#e8e2d6',.020,[z(2.12),x],[z(3.35),x]);});
}
function ford(a,i){const z=d=>Z(i,d);if(i===3)a.both(()=>{a.fill('#d74099',[z(4.45),.30],[z(4.44),.86],[z(3.65),.91,z(2.99),.73,z(2.62),.65],[z(1.92),.51,z(1.65),.46,z(1.52),.34],[z(2.65),.33],[z(4.45),.30]);for(let j=0;j<3;j++)flames(a,z,4.32-j*.06,1.75+j*.20,.44+j*.13,.062,1.2+j,'#914bb7');});}
export const ART=Object.fromEntries(CARS.map((c,i)=>[c.key,[a=>i===0?fire(a):i===1||i===4?bel(a,i):ford(a,i)]]));
