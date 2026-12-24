// Six exact physical 2000 editions; shared factory SKU still distinct castings.
import {CARS as Late} from './road100-late-e-data.js?v=1';
import {CARS as C1} from './road100-early-e-data.js?v=1';
import {CARS as Early} from './road100-99-b-data.js?v=1';
import {CARS as Mid} from './road100-99-c-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const donor={nomad:Late.find(c=>c.id===2629),custom:Late.find(c=>c.id===2629),c53:C1.find(c=>c.id===2025),olds:Early.find(c=>c.id===2061),wedge:Mid.find(c=>c.id===2062)};
const rows=[
 {
  "id": 2080,
  "key": "100-24553-nomad",
  "sku": "24553",
  "name": "1957 Chevrolet Nomad Stock Cool N Custom",
  "paint": "#61bdcf",
  "trim": "#232427",
  "wheel": "#c8c9c7",
  "mm": 75,
  "donor": "nomad",
  "coat": "enamel",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/1957-chevy-nomad-2000-bleu-24553",
   "https://catalog.hwcollectorsnews.com/Variation/Details/21ac2726-7f60-45f6-a1f0-e9112ed40b99",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/123121/01_03d7322e-a9da-41a7-8be9-034860d1ead9.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1957 Chevy Nomad-15039-fd1460fa.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwset/24553.jpg",
   "https://hwcollectorsnews.com/1957-chevy-nomad-stock-75mm-2000/"
  ]
 },
 {
  "id": 2081,
  "key": "100-24553-custom",
  "sku": "24553",
  "name": "1957 Chevrolet Nomad Custom Red",
  "paint": "#b72232",
  "trim": "#404041",
  "wheel": "#c8c9c7",
  "mm": 78,
  "donor": "custom",
  "coat": "metalflake",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/1957-chevy-nomad-custom-2000-rouge-24553",
   "https://catalog.hwcollectorsnews.com/Variation/Details/1dc99cf0-3917-43aa-af8e-894a8930bc55",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14179/01_e1726083-0bfe-4d24-93f9-c5a1c8ede543.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1957 Chevy Nomad Custom-15038-f87e4b82.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1957 Chevy Nomad Custom-15038-7b76beae.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1957 Chevy Nomad Custom-15038-eaf51599.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1957 Chevy Nomad Custom-15038-3cf80983.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1957 Chevy Nomad Custom-15038-8e625786.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwset/24553.jpg"
  ]
 },
 {
  "id": 2082,
  "key": "100-26266-wedge",
  "sku": "26266",
  "name": "1963 Plymouth 426 Max Wedge Car Craft",
  "paint": "#eb751f",
  "trim": "#d4bc9a",
  "wheel": "#c7c9c7",
  "mm": 82,
  "donor": "wedge",
  "coat": "enamel",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/1963-plymouth-426-max-wedge-2000-orange-26266",
   "https://catalog.hwcollectorsnews.com/Variation/Details/04d5a1d9-ca9a-4939-8930-9201bd496495",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13158/01_0c3b7c50-4c79-4090-9304-f8a06f9ab06e.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1963 Plymouth 426 Max Wedge-26722-c1ac7af2.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1963 Plymouth 426 Max Wedge-26722-bfb46f84.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1963 Plymouth 426 Max Wedge-26722-a3f7df9c.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1963 Plymouth 426 Max Wedge-26722-73a83349.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1963 Plymouth 426 Max Wedge-26722-f85787a0.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwset/26266.jpg"
  ]
 },
 {
  "id": 2083,
  "key": "100-26266-olds",
  "sku": "26266",
  "name": "1969 Oldsmobile 442 Green Car Craft",
  "paint": "#5aa743",
  "trim": "#212322",
  "wheel": "#c8c8c7",
  "mm": 80,
  "donor": "olds",
  "coat": "metalflake",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/1969-oldsmobile-442-2000-vert-26266",
   "https://catalog.hwcollectorsnews.com/Variation/Details/34e4c557-06c6-428b-be53-01c70c098df1",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14086/01_b84a0121-9b69-41c0-a737-d592479a7efc.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14088/02_9f5a4a5b-9e94-412f-8b38-aeb10062cf1a.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/14099/03_602cd989-29ab-4cc3-b60d-3b6441b804ae.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1969 Oldsmobile 442-19268-93d19935.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1969 Oldsmobile 442-19268-2da9798d.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1969 Oldsmobile 442-19268-1447801c.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1969 Oldsmobile 442-19268-49869912.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1969 Oldsmobile 442-19268-a02262db.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1969 Oldsmobile 442-19268-064d5c8e.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwset/26266.jpg"
  ]
 },
 {
  "id": 2084,
  "key": "100-22053-blue",
  "sku": "22053",
  "name": "1953 Chevrolet Corvette Light Blue",
  "paint": "#5b9ec8",
  "trim": "#3770a3",
  "wheel": "#d5d5d2",
  "mm": 68,
  "donor": "c53",
  "coat": "metalflake",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/53-corvette-2000-bleu-22053",
   "https://catalog.hwcollectorsnews.com/Variation/Details/35e35862-a467-4c62-9103-9519fb5fc753",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9739/01_b3dd2a05-b312-416c-9f5f-b5818f15187a.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-18796-9bf71952.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-18796-76b1e1d7.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-18796-b4b158ab.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-18796-075cba9b.jpg?v=",
   "https://hwcollectorsnews.com/53-corvette-68mm-1998/",
   "https://nowandthengalleria.com/hot-wheels-collectibles-1953-corvette-car-with-case-blue-by-mattel/",
   "https://cdn11.bigcommerce.com/s-u31rcc3p/images/stencil/1280x1280/products/1382/10171/20191030_020035__99892.1743735978.jpg?c=2"
  ]
 },
 {
  "id": 2085,
  "key": "100-22053-yellow",
  "sku": "22053",
  "name": "1953 Chevrolet Corvette Pale Yellow",
  "paint": "#e7e995",
  "trim": "#1d2022",
  "wheel": "#d5d5d2",
  "mm": 68,
  "donor": "c53",
  "coat": "enamel",
  "refs": [
   "https://www.hwcgarage.com/en/vehicle/53-corvette-2000-jaune-22053",
   "https://catalog.hwcollectorsnews.com/Variation/Details/47b2029d-72e4-4b10-853e-4b3a9f4a5acf",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9103/01_5bb6a09f-01b6-4b96-a67f-7b3920742773.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9107/02_388531a0-7528-4607-86b2-33683e10e85b.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9111/03_d59e2b60-3120-40d3-a8cb-325bee32c933.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16217-20042f90.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16217-a2fb7474.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16217-f8b28a92.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16217-02f1a0c2.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16217-fdf3c19a.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16217-21260d37.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16217-a0ed45b8.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16217-9ab13548.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16217-95125851.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwbox/22053.jpg",
   "https://hwcollectorsnews.com/53-corvette-68mm-1998/",
   "https://nowandthengalleria.com/hot-wheels-collectibles-1953-corvette-car-with-case-blue-by-mattel/",
   "https://cdn11.bigcommerce.com/s-u31rcc3p/images/stencil/1280x1280/products/1382/10171/20191030_020035__99892.1743735978.jpg?c=2"
  ]
 }
];
const nomadOpen={name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.62,R:7.2,h:3.0,y:.82,z:-.60}};
export const CARS=rows.map(r=>({...donor[r.donor],id:r.id,key:r.key,code:'H'+(r.id-2000).toString(36).toUpperCase().padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:'2000-'+r.key.slice(4),hundredReleaseYear:2000,series:'100% 限定',name:r.name+' · 100%',short:r.name,engine:r.donor==='nomad'||r.donor==='custom'||r.donor==='olds'?'V8 · 模拟估算':donor[r.donor].engine,collection:'HOT WHEELS 100% / 2000 / '+r.sku,paint:r.paint,trim:r.trim,wheel:r.wheel,castingLengthMm:r.mm,
 ...(r.donor==='custom'?{dims:{...donor.custom.dims,height:1.40},open:undefined}:r.donor==='nomad'?{open:nomadOpen}:{}),
 sources:r.refs.map(u=>['实体版本与开合照片',u.replaceAll("'",'%27').replaceAll(' ','%20')])}));
export const PAINT=Object.fromEntries(rows.map(r=>[r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:Math.max(2.4,donor[r.donor].dims.length*.56),y:Math.min(1,1.55/donor[r.donor].dims.height),side:donor[r.donor].dims.width*.34},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.paint,paint:r.paint,coat:idCoat(r.coat),art:1},{name:r.name+' '+r.sku+' · 原色净漆（模拟）',ink:r.paint,paint:r.paint,coat:idCoat(r.coat)},{name:r.name+' '+r.sku+' · 石墨（模拟）',ink:'#2c3036',paint:'#2c3036',coat:idCoat('metalflake')}]}]));
// Artwork refined from exact images during mesh construction.
const silver='#cececb',violet='#564095',gold='#d4b266',dark='#222326',z=(front,wb,d)=>d-front-wb/2;
const flame=(a,Z,d,y,len,h)=>a.fill(violet,[Z(d),y-h],[Z(d+len*.19),y-h*.95,Z(d+len*.45),y+h*.42,Z(d+len*.66),y+h*.16],[Z(d+len*.85),y+h*.08,Z(d+len*.95),y,Z(d+len),y],[Z(d+len*.74),y+h*.17,Z(d+len*.43),y+h*.63,Z(d+len*.24),y+h],[Z(d),y+h]);
export const ART=Object.fromEntries(rows.map(r=>[r.key,[a=>{
 if(r.donor==='nomad'||r.donor==='custom'){const Z=d=>z(.96,2.76,d);a.both(()=>{a.line(silver,.021,[Z(.26),.81],[Z(1.68),.86],[Z(3.10),.86],[Z(4.90),.93]);if(r.donor==='custom'){a.fill(silver,[Z(3.11),.58],[Z(3.42),.74,Z(4.15),.77,Z(4.80),.89],[Z(4.58),.61],[Z(4.30),.55],[Z(3.11),.58]);a.word('HOT WHEELS',Z(4.15),.745,.105,'#252426',{slant:true,squash:.89});a.word('HOT WHEELS',Z(4.15),.745,.086,'#f5f1ea',{slant:true,squash:.88});}});}
 if(r.donor==='wedge'){const Z=d=>z(1.02,2.96,d);a.both(()=>{
  a.fill(violet,[Z(.04),.27],[Z(.04),.90],[Z(.74),.90],[Z(1.27),.65],[Z(.86),.28]);
  a.fill(violet,[Z(.66),.83],[Z(1.05),.88,Z(1.42),.72,Z(1.77),.76],[Z(2.18),.79,Z(2.71),.89,Z(3.58),.76],[Z(3.00),.75,Z(2.76),.65,Z(2.32),.66],[Z(1.69),.68,Z(1.55),.56,Z(1.22),.55],[Z(.66),.56]);
  a.fill(violet,[Z(.64),.54],[Z(1.34),.50,Z(1.73),.67,Z(2.25),.62],[Z(2.79),.56,Z(3.19),.37,Z(4.05),.49],[Z(3.42),.37,Z(2.88),.48,Z(2.43),.48],[Z(1.74),.39,Z(1.21),.47,Z(.64),.37]);
  a.fill(violet,[Z(2.04),.32],[Z(2.50),.43,Z(2.92),.34,Z(3.26),.45],[Z(3.66),.57,Z(4.09),.65,Z(4.65),.58],[Z(4.29),.61,Z(3.97),.45,Z(3.66),.40],[Z(3.26),.31,Z(2.94),.31,Z(2.04),.26]);
 });a.top(()=>{a.fill(violet,[Z(.02),-.93],[Z(.02),.93],[Z(.52),.93],[Z(.62),.56],[Z(.57),0],[Z(.62),-.56],[Z(.52),-.93]);for(const x of [-.67,.67])flame(a,Z,.40,x,1.31,.15);for(const x of [-.38,.38])flame(a,Z,.34,x,.79,.075);});}
 if(r.donor==='olds'){const Z=d=>z(1.01,2.82,d);a.top(()=>{a.line(dark,.17,[Z(.15),0],[Z(1.65),0]);a.line(gold,.13,[Z(.15),0],[Z(1.65),0]);a.fill(dark,[Z(2.13),-.39],[Z(3.15),-.39],[Z(3.15),.39],[Z(2.13),.39]);a.fill(gold,[Z(2.15),-.365],[Z(3.13),-.365],[Z(3.13),.365],[Z(2.15),.365]);});a.both(()=>{a.line(dark,.043,[Z(.32),.76],[Z(1.20),.77],[Z(1.62),.80],[Z(3.40),.82],[Z(4.88),.77]);a.line(gold,.024,[Z(.32),.76],[Z(1.20),.77],[Z(1.62),.80],[Z(3.40),.82],[Z(4.88),.77]);});a.tail(()=>a.fill(gold,[-.35,.61],[.35,.61],[.35,.79],[-.35,.79]));}
}]]));
