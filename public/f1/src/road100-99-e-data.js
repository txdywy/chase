// 1999–2000 physical standalone releases, each documented variant independent.
import {CARS as Early} from './road100-early-b-data.js?v=1';
import {CARS as Mid} from './road100-99-b-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const donor={buick:Early.find(c=>c.id===2011),daytona:Early.find(c=>c.id===2009),el59:Mid.find(c=>c.id===2059)};
const rows=[
 {
  "id": 2074,
  "key": "100-20280-pink",
  "sku": "20280",
  "release": 1999,
  "name": "1950 Buick Elwoody Redwood Pink",
  "color": "#d13a99",
  "trim": "#eee6d3",
  "wheel": "#c7c8c8",
  "coat": "metalflake",
  "donor": "buick",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/redwood-custom-50-buick-1999-rose-20280",
   "https://catalog.hwcollectorsnews.com/Variation/Details/54b7e97e-6702-4d28-a62f-aa7149ae4e07",
   "https://hwcollectorsnews.com/50s-buick-woody-80mm-1997/",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9571/01_d6bfeeaa-46d3-4725-8940-a183a3338eb8.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9572/02_da8895c7-e147-46c3-bade-de7be3347a42.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9573/03_0e1de94f-212f-42f8-864d-e806a77b68bc.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9577/04_1a945406-3497-4383-b8c7-adcc5db2e4c2.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-19143-e0d3fa2e.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-19143-512792fd.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-19143-eed6c82f.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-19143-43382031.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-19143-be8622bc.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwbox/20280a.jpg"
  ]
 },
 {
  "id": 2075,
  "key": "100-20280-red",
  "sku": "20280",
  "release": 1999,
  "name": "1950 Buick Elwoody Redwood Red",
  "color": "#b7252d",
  "trim": "#a76a37",
  "wheel": "#c7c8c8",
  "coat": "metalflake",
  "donor": "buick",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/redwood-custom-50-buick-1999-rouge-20280",
   "https://catalog.hwcollectorsnews.com/Variation/Details/674c9389-284e-4b3a-b400-c29d7e60c303",
   "https://hwcollectorsnews.com/50s-buick-woody-80mm-1997/",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9836/01_78299497-3677-46ac-b027-e126eea4f6e5.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-4038-9f6a09f0.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-4038-f987ad58.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-4038-c6ac7f61.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-4038-da2ca0d0.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_50_s Buick ElWoody-4038-6b6c00d4.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwbox/20280.jpg"
  ]
 },
 {
  "id": 2076,
  "key": "100-22051-green",
  "sku": "22051",
  "release": 2000,
  "name": "1965 Shelby Cobra Daytona Coupe Green",
  "color": "#183e32",
  "trim": "#202022",
  "wheel": "#dfd311",
  "coat": "enamel",
  "donor": "daytona",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/1965-shelby-cobra-daytona-coupe-2000-vert-22051",
   "https://catalog.hwcollectorsnews.com/Variation/Details/61e49ca4-f074-43d6-9132-ab4a907ba89c",
   "https://hwcollectorsnews.com/1965-shelby-cobra-daytona-71mm-1997/",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9042/01_ef47f4e1-0d50-4099-a6b9-88fb68aa0470.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9044/02_bee3375c-a981-4194-9220-ec19f24e1d44.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9047/03_35116414-1e16-4817-b72b-586ab4c93b9d.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2877-ce526c0f.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2877-8d98dd82.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2877-087dad6d.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2877-8fa7df6f.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2877-144e71d2.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2877-9885398a.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2877-158112aa.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwbox/22051a.jpg"
  ]
 },
 {
  "id": 2077,
  "key": "100-22051-red",
  "sku": "22051",
  "release": 2000,
  "name": "1965 Shelby Cobra Daytona Coupe Red",
  "color": "#d92b2b",
  "trim": "#202022",
  "wheel": "#e7e6df",
  "coat": "enamel",
  "donor": "daytona",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/1965-shelby-cobra-daytona-coupe-2000-rouge-22051",
   "https://catalog.hwcollectorsnews.com/Variation/Details/f3868dc7-58e6-47cc-b3b4-affc4f4cee86",
   "https://hwcollectorsnews.com/1965-shelby-cobra-daytona-71mm-1997/",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9474/01_b53315da-f9c7-478c-b325-9dd5dd2b557f.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9476/02_e95c0416-9132-4e82-8fd1-e954be8beabe.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2848-2bb8e2cb.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2848-db8a7ec4.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2848-410ef338.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1965 Shelby Cobra Daytona-2848-ac58865c.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwbox/22051.jpg"
  ]
 },
 {
  "id": 2078,
  "key": "100-26791-black",
  "sku": "26791",
  "release": 2000,
  "name": "1959 Chevrolet El Camino Black/White",
  "color": "#161719",
  "trim": "#a12d34",
  "wheel": "#c7c7c5",
  "coat": "enamel",
  "donor": "el59",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/59-chevrolet-el-camino-2000-noir-26791",
   "https://catalog.hwcollectorsnews.com/Variation/Details/b9989b81-e87f-4751-b06a-7fc41bf6b3a3",
   "https://hwcollectorsnews.com/59-1959-chevrolet-el-camino-82mm-1999/",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/124313/01_5f186acd-feb1-4c03-95f7-7d0de1f34def.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19237-013d42d2.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19237-9abf0119.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19237-1804324f.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19237-2df4725e.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19237-38d11c19.jpg?v=",
   "https://southtexasdiecast.com/hwguide/images/hwbox/26791.jpg"
  ]
 },
 {
  "id": 2079,
  "key": "100-26791-red",
  "sku": "26791",
  "release": 2000,
  "name": "1959 Chevrolet El Camino Red/Black",
  "color": "#d52721",
  "trim": "#a12d34",
  "wheel": "#c7c7c5",
  "coat": "enamel",
  "donor": "el59",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/59-chevrolet-el-camino-2000-rouge-26791",
   "https://catalog.hwcollectorsnews.com/Variation/Details/95949c78-d65e-4877-abc6-3d35813e1607",
   "https://hwcollectorsnews.com/59-1959-chevrolet-el-camino-82mm-1999/",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13121/01_344ef265-c153-4148-9d89-85dab48dff54.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13126/02_c1ec31d4-e1ec-4818-8178-add5945c77bc.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13136/03_98e6d819-40c0-40d5-9d19-c4282b704b08.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/13141/04_81bd7091-bbf1-4d18-b420-608fd38fd1c5.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19227-63826147.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19227-81903923.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19227-a269fe55.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19227-5e20d0e8.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1959 El Camino-19227-32541ab7.jpg?v="
  ]
 }
];
const buickOpen={name:['开机盖','关机盖'],view:1,angle:1.02,shot:{a:.62,R:7.7,h:3.2,y:.85,z:-.7}};
export const CARS=rows.map(r=>({...donor[r.donor],id:r.id,key:r.key,code:'H'+(r.id-2000).toString(36).toUpperCase().padStart(2,'0'),sku:r.sku,physicalSku:r.sku,physicalEdition:r.release+'-'+r.key.slice(4),hundredReleaseYear:r.release,name:r.name+' · 100%',short:r.name,collection:'HOT WHEELS 100% / '+r.release+' / '+r.sku,paint:r.color,trim:r.trim,wheel:r.wheel,castingLengthMm:r.donor==='el59'?82:donor[r.donor].castingLengthMm,open:r.donor==='buick'?buickOpen:donor[r.donor].open,sources:r.src.map(u=>['实体版本与分色、开合照片',u])}));
export const PAINT=Object.fromEntries(rows.map(r=>[r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:Math.max(2.4,donor[r.donor].dims.length*.56),y:Math.min(1,1.55/donor[r.donor].dims.height),side:donor[r.donor].dims.width*.34},finishes:[{name:r.name+' · 实体原版',ink:r.color,paint:r.color,coat:idCoat(r.coat),art:1},{name:r.name+' · 原色净漆（模拟）',ink:r.color,paint:r.color,coat:idCoat(r.coat)},{name:r.name+' · 石墨（模拟）',ink:'#2c3036',paint:'#2c3036',coat:idCoat('metalflake')}]}]));
const silver='#c7c9c7';
export const ART=Object.fromEntries(rows.map(r=>[r.key,[a=>{

 if(r.donor==='daytona'){const z=d=>d-.79-2.77/2,green=r.id===2076,ink=green?'#e0d118':'#efeeea',width=green?.148:.30,offsets=green?[-.117,.117]:[0];a.top(()=>{for(const x of offsets)a.line(ink,width,[z(.015),x],[z(4.59),x]);});a.tail(()=>{for(const x of offsets)a.line(ink,width,[x,.25],[x,1.12]);});}
 if(r.donor==='el59'){a.both(()=>{a.line(silver,.035,[-2.31,.66],[-.95,.66],[.38,.70],[2.46,.87]);a.line('#727775',.016,[-2.31,.64],[-.95,.64],[.38,.68],[2.46,.85]);a.word('El Camino',.63,.64,.058,silver,{slant:true});});}
}]]));
