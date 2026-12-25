// 30th Anniversary '69 Muscle Cars and 2000 Cool Collectibles: exact 7 editions.
import {CARS as L} from './road100-late-d-data.js?v=1';
import {CARS as C} from './road100-99-c-data.js?v=1';
import {CARS as N} from './road100-preferred-n-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://www.hwcgarage.com/en/vehicle/',G='https://hwcollectorsnews.com/plymouth-hemi-gtx-1969-82mm-1999/',E='https://hwcollectorsnews.com/1970-el-camino-78mm-1999/',A='https://hwcollectorsnews.com/1969-amx-77mm-1999/';
const rows=[
[2429,'100-22856-amx','22856',1999,'1969 AMC AMX 390 Lime','#b0c825','#242628',77,C.find(x=>x.id===2063),'1969-amx-1999-vert-22856',A,'enamel'],
[2430,'100-22856-gtx','22856',1999,'1969 Plymouth Hemi GTX Blue','#2175c9','#242628',82,L.find(x=>x.id===2621),'1969-plymouth-hemi-gtx-1999-bleu-22856',G,'enamel'],
[2431,'100-24791-el-blue','24791',2000,'1970 Chevrolet El Camino SS454 Blue','#194ed4','#1e2023',78,N.find(x=>x.id===2310),'1970-chevy-el-camino-2000-bleu-24791',E,'enamel'],
[2432,'100-24791-el-gold','24791',2000,'1970 Chevrolet El Camino SS454 Gold','#ac8a37','#202124',78,N.find(x=>x.id===2310),'1970-chevy-el-camino-2000-dore-24791',E,'metalflake'],
[2437,'100-26798-gtx-black','26798',2000,'1969 Plymouth Hemi GTX Black','#17191b','#b52029',82,L.find(x=>x.id===2621),'1969-plymouth-hemi-gtx-2000-noir-26798',G,'enamel'],
[2438,'100-26798-gtx-green','26798',2000,'1969 Plymouth Hemi GTX Dark Green','#17382c','#202427',82,L.find(x=>x.id===2621),'1969-plymouth-hemi-gtx-2000-vert-26798',G,'metalflake'],
[2439,'100-26798-gtx-orange','26798',2000,'1969 Plymouth Hemi GTX Orange','#ed6a25','#202023',82,L.find(x=>x.id===2621),'1969-plymouth-hemi-gtx-2000-orange-26798',G,'enamel']
];
const hood={name:['开机盖','关机盖'],view:2,angle:1.10,shot:{a:-1.16,R:10.1,h:3.15,y:.98,z:-.42}};
export const CARS=rows.map(([id,key,sku,rel,name,paint,trim,mm,d,page,hcn,coat],i)=>({...d,id,key,sku,physicalSku:sku,physicalEdition:rel+'-'+key.slice(4),hundredReleaseYear:rel,series:'100% 限定',name:name+' · 100%',short:name,code:'AF'+(i+1),collection:'HOT WHEELS 100% / '+rel+' / '+sku,estimated:true,paint,trim,wheel:'#d2d4d3',castingLengthMm:mm,open:[1,4,5,6].includes(i)?hood:d.open,sources:[['实体照片',H+page],['同一实体工具与打开引擎盖',hcn],['实体目录','https://southtexasdiecast.com/hwguide/'+(rel===1999?'hwset.html':'hwbox.html')],...([4,5,6].includes(i)?[['实物颜色照片','https://hwcollectorsnews.com/wp-content/uploads/2021/11/'+({4:'IMG_7794',5:'IMG_8534',6:'IMG_8499'}[i])+'.jpg']]:[])]}));
export const PAINT=Object.fromEntries(rows.map((r,i)=>{const c=CARS[i];return[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.58,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(r[11]??'enamel'),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292d30',paint:'#292d30',coat:idCoat('metalflake')}]}];}));
const K='#202023',W='#edede5',S='#bfc3c8',R='#bc3035';const z=(i,d)=>d-([.87,1.00,1.0,1.0,1.0,1.0,1.0][i])-CARS[i].dims.wheelbase/2;
function amx(a){const q=d=>z(0,d);a.top(()=>{for(const x of [-.16,.16])a.line(K,.18,[q(.12),x],[q(4.45),x]);});}
function gtx(a,i){const q=d=>z(i,d);a.both(()=>{a.word('GTX',q(3.35),.40,.080,S,{slant:1,squash:.78});if(i===6)a.word('HEMI',q(1.72),.46,.12,K,{squash:.85});});}
function el(a,i){const q=d=>z(i,d);a.top(()=>{for(const x of [-.21,.21]){a.fill(i===2?W:K,[q(.10),x-.14],[q(1.67),x-.14],[q(1.67),x+.14],[q(.10),x+.14]);a.line(i===2?W:K,.014,[q(.15),x-.166],[q(1.63),x-.166]);}});a.both(()=>{a.word('EL CAMINO',q(1.62),.70,.061,S,{squash:.64});a.word('SS',q(1.62),.63,.091,W);a.word('454',q(1.62),.57,.047,W);});}
export const ART=Object.fromEntries(CARS.map((c,i)=>[c.key,[a=>i===0?amx(a):i===2||i===3?el(a,i):gtx(a,i)]]));
