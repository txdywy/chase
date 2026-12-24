// 1998 physical Corvette Showcase I/II and Street Rodder 2-car sets.
import {CARS as Early} from './road100-early-c-data.js?v=1';
import {CARS as Late} from './road100-late-a-data.js?v=1';
import {CARS as Older} from './road100-99-d-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const c82=Early.find(c=>c.id===2018),c98=Early.find(c=>c.id===2016),f47=Early.find(c=>c.id===2017),f34=Older.find(c=>c.id===2070),c67=Late.find(c=>c.id===2604);
const rows=[
 {
  "id": 2025,
  "key": "100-19028-c53",
  "sku": "19028",
  "name": "1953 Chevrolet Corvette White",
  "color": "#f2eee1",
  "trim": "#c3222b",
  "coat": "enamel",
  "donor": "c53",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/53-corvette-1998-blanc-19028",
   "https://catalog.hwcollectorsnews.com/Variation/Details/d76fc087-6edc-470b-b435-cbb317595b8e",
   "https://southtexasdiecast.com/hwguide/images/hwset/19028.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10901/01_ac4ca763-dfbf-49ae-9a28-5093cab8d55f.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16821-0fbb9144.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16821-3bd1a274.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16821-a53cb0e3.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16821-6e1f6140.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/1953 Corvette-16821-83edb38a.jpg?v=",
   "https://hwcollectorsnews.com/53-corvette-68mm-1998/",
   "https://nowandthengalleria.com/hot-wheels-collectibles-1953-corvette-car-with-case-blue-by-mattel/",
   "https://cdn11.bigcommerce.com/s-u31rcc3p/images/stencil/1280x1280/products/1382/10171/20191030_020035__99892.1743735978.jpg?c=2"
  ]
 },
 {
  "id": 2026,
  "key": "100-19028-c82",
  "sku": "19028",
  "name": "1982 Chevrolet Corvette Stingray Red",
  "color": "#df2928",
  "trim": "#202022",
  "coat": "enamel",
  "donor": "c82",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/1982-corvette-1998-rouge-19028",
   "https://catalog.hwcollectorsnews.com/Variation/Details/3ad8d214-cfde-4e54-a1ee-133829962c69",
   "https://southtexasdiecast.com/hwguide/images/hwset/19028.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10009/01_9a5e2050-d714-48de-a50d-a89a636f8a02.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10010/02_b4e75eb3-fba6-4b4a-b1fe-4ed5ddd35e52.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10015/03_1b27581a-dcd2-41c6-b281-ecd6df7c82df.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-6117-e623e8ff.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-6117-47ec624d.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-6117-5556d484.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-6117-ce8807f3.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/_82 Corvette Stingray-6117-4a573773.jpg?v="
  ]
 },
 {
  "id": 2027,
  "key": "100-20440-c67",
  "sku": "20440",
  "name": "1967 Chevrolet Corvette Stingray 427 Blue",
  "color": "#386db7",
  "trim": "#55565a",
  "coat": "metalflake",
  "donor": "c67",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/1967-corvette-1998-bleu-20440",
   "https://catalog.hwcollectorsnews.com/Variation/Details/f95127af-06df-462e-80c6-b0234cfcb419",
   "https://southtexasdiecast.com/hwguide/images/hwset/20440.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9926/01_ee1ae930-d51f-4051-82cf-2c38845122c9.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9928/02_06184a65-3d26-47a9-a650-fd3294168a49.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/67 Corvette Stingray-16215-178d8fda.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/67 Corvette Stingray-16215-436cfd5c.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/67 Corvette Stingray-16215-322f358b.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/67 Corvette Stingray-16215-22ca1dc5.jpg?v=",
   "https://hwcollectorsnews.com/67-corvette-stingray-69mm-1998/",
   "https://blogger.googleusercontent.com/img/a/AVvXsEh-VBt___qXCIgpgZqIPRZEIxYEy2v4lxYlqboXIv_DpUjWllmNxYo89t5ZyhfwW-fnkA6O35b_v9Yx3vm6CFEq4lc73kPzT9tXWwpXJGqgU2zSKkC65LppK8hVjOmPXTIhJknDwU3Q7I2kdeannFxUtcKWMqWddxIFyo5198uTIKsurdU6zNxy1Bd5=s974"
  ]
 },
 {
  "id": 2028,
  "key": "100-20440-c98",
  "sku": "20440",
  "name": "1998 Chevrolet Corvette C5 Convertible Silver/Red",
  "color": "#c1c3c4",
  "trim": "#c6242b",
  "coat": "metalflake",
  "donor": "c98",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/1998-corvette-convertible-argent-20440",
   "https://catalog.hwcollectorsnews.com/Variation/Details/71a5c1e8-7168-47be-b715-09afcf3bbbc5",
   "https://southtexasdiecast.com/hwguide/images/hwset/20440.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9713/01_60865eac-12ee-4d02-a190-ff0ddfbc8ecf.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/9718/02_85f7f5ee-6a4a-477a-a84f-22d176836c61.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/98 Corvette Convertible-16216-6bd73630.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/98 Corvette Convertible-16216-040f3eac.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/98 Corvette Convertible-16216-5ff95176.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/98 Corvette Convertible-16216-c5b38080.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/98 Corvette Convertible-16216-dcdf5aab.jpg?v=",
   "https://hwcollectorsnews.com/98-corvette-convertible-71mm-1998/"
  ]
 },
 {
  "id": 2029,
  "key": "100-19033-f34",
  "sku": "19033",
  "name": "1934 Ford Convertible Orange",
  "color": "#e85b25",
  "trim": "#dabe91",
  "coat": "enamel",
  "donor": "f34",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/34-ford-convertible-1998-orange-19033",
   "https://catalog.hwcollectorsnews.com/Variation/Details/f600889b-c58b-4b73-a914-a84fff303fb1",
   "https://southtexasdiecast.com/hwguide/images/hwset/19033.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10675/01_ddd0de48-4e12-497b-a11c-0683134d2a7b.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10699/02_42ecd78b-c5f5-4a67-814c-6a3a7099e256.webp",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10701/03_a0df8e23-4294-49b8-8427-dc24950eceaf.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/34 Ford Roadster-16780-8f971463.jpg?v="
  ]
 },
 {
  "id": 2030,
  "key": "100-19033-f47",
  "sku": "19033",
  "name": "1947 Ford Convertible Purple",
  "color": "#702b96",
  "trim": "#55217a",
  "coat": "metalflake",
  "donor": "f47",
  "src": [
   "https://www.hwcgarage.com/en/vehicle/47-ford-convertible-1998-violet-19033",
   "https://catalog.hwcollectorsnews.com/Variation/Details/0db9950b-6360-4a44-add8-ab6620167969",
   "https://southtexasdiecast.com/hwguide/images/hwset/19033.jpg",
   "https://www.hwcgarage.com/_img/rs:fit:1280:1280/el:1/q:80/plain/s3://media-hwc/public/10038/01_1875346c-0c2d-4e4e-bb35-6e66c7ce74ab.webp",
   "https://images.hwcollectorsnews.com/images/Variation/wm/47 Ford Convertible-16820-0f9217bf.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/47 Ford Convertible-16820-68f530c1.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/47 Ford Convertible-16820-140faaa2.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/47 Ford Convertible-16820-1c4d9906.jpg?v=",
   "https://images.hwcollectorsnews.com/images/Variation/wm/47 Ford Convertible-16820-2079aef4.jpg?v="
  ]
 }
];
const donor={c82,c98,c67,f34,f47,c53:c98};
function base(r){if(r.donor!=='c53')return donor[r.donor];return {...c98,year:1953,make:'Chevrolet',dims:{length:4.28,width:1.79,height:1.22,wheelbase:2.44,trackF:1.42,trackR:1.43},tyres:{front:'195/70 R15',rear:'205/70 R15',rimF:15,rimR:15},ps:150,kw:110,nm:302,kg:1300,zero100:10.5,vmax:170,rpm:{torque:[2400,2400],power:[4200,4200]},est:{...c98.est,redline:4900,front:.52},gears:3,gearbox:'3 速 · 游戏仿真（原车 Powerglide）',castingLengthMm:68,engine:'3.9 L 直列六缸 · 模拟估算',open:{name:['开机盖','关机盖'],view:2,angle:-.98,shot:{a:-1.15,R:7.9,h:3.12,y:.87,z:-.44}}};}
export const CARS=rows.map(r=>{const c=base(r);return {...c,id:r.id,key:r.key,code:'HG'+(r.id-2000).toString(36).toUpperCase(),sku:r.sku,physicalSku:r.sku,physicalEdition:'1998-'+r.key.slice(4),hundredReleaseYear:1998,series:'100% 限定',name:r.name+' · 100%',short:r.name,collection:'HOT WHEELS 100% / 1998 / '+r.sku+' · '+r.name,estimated:true,paint:r.color,trim:r.trim,wheel:'#d5d5d2',photoProportions:{wheelbase:c.dims.wheelbase/c.dims.length,height:c.dims.height/c.dims.length,method:'physical photo and same-tool visual estimates'},sources:r.src.map(u=>['实体版本照片及目录',u])};});
export const PAINT=Object.fromEntries(rows.map(r=>{const c=CARS.find(c=>c.id===r.id);return [r.key,{id:r.id,number:'HW100-'+r.id,atlas:{half:c.dims.length*.56,y:Math.min(1,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:r.name+' '+r.sku+' · 实体原版',ink:r.color,paint:r.color,coat:idCoat(r.coat),art:1},{name:r.name+' '+r.sku+' · 原色净漆（模拟）',ink:r.color,paint:r.color,coat:idCoat(r.coat)},{name:r.name+' '+r.sku+' · 石墨（模拟）',ink:'#292d34',paint:'#292d34',coat:idCoat('metalflake')}]}]}));
const W='#eeeae0',S='#c6c6c4',K='#151719',R='#b52b25',P='#6c3284',Y='#e6b34b';
const z=(d,front,wb)=>d-front-wb/2;
export const ART={
 '100-19028-c53':[a=>{a.top(()=>{const x=z(.36,.93,2.44);a.disc(K,x,0,.053);a.fill(R,[x-.040,-.03],[x+.040,-.03],[x+.014,.03],[x-.014,.03]);});}],
 '100-19028-c82':[a=>a.both(()=>a.word('CROSS FIRE INJECTION',z(1.67,1.13,2.61),.63,.058,S,{squash:.75}))],
 '100-20440-c67':[a=>{a.top(()=>{const x=d=>z(d,.86,2.49);a.fill(W,[x(.28),0],[x(.54),-.075],[x(.79),-.14],[x(1.22),-.33],[x(1.47),-.29],[x(1.47),.29],[x(1.22),.33],[x(.79),.14],[x(.54),.075]);});a.both(()=>a.word('427',z(1.11,.86,2.49),.67,.059,S));}],
 '100-20440-c98':[a=>a.top(()=>{for(const d of [.36,4.20]){const x=z(d,.91,2.63);a.fill(K,[x-.07,-.045],[x+.066,0],[x-.07,.045],[x-.025,0]);a.fill(R,[x-.045,-.036],[x+.051,0],[x-.023,.005]);}})],
 '100-19033-f34':[a=>a.both(()=>{const x=d=>z(d,.63,2.84);a.fill(P,[x(.41),.83],[x(1.45),.86],[x(1.55),.60],[x(.42),.62]);for(let j=0;j<3;j++){const d=1.52+j*.09,y=.59+j*.11;a.line(Y,.022,[x(d),y],[x(1.95),y+.04],[x(2.14),y-.025,x(2.45),y+.09,x(2.64),y+.035],[x(2.91),y-.018,x(3.08),y+.06,x(3.33-j*.10),y+.035]);}for(let j=0;j<9;j++)a.line(P,.027,[x(.45+j*.112),.53],[x(.40+j*.112),.77]);})],
 '100-19033-f47':[a=>{a.top(()=>{const x=d=>z(d,.82,3.08);for(const s of [-1,1])a.line(S,.014,[x(.43),s*.05],[x(1.57),s*.48]);a.line('#47a0c9',.012,[x(.72),-.20],[x(.93),-.08],[x(1.25),0],[x(.93),.08],[x(.72),.20]);a.line('#e9a8ca',.009,[x(.83),-.08],[x(1.18),0],[x(.83),.08]);});a.both(()=>a.line(S,.014,[z(1.8,.82,3.08),.86],[z(3.31,.82,3.08),.86]));}]
};
